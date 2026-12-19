import test from "node:test";
import assert from "node:assert/strict";
import {
  personalProfileSchema,
  academicProfileSchema,
} from "../src/features/profile/schemas/profile.schema.js";
import {
  verificationSubmitSchema,
  verificationReviewSchema,
} from "../src/features/verification/schemas/verification.schema.js";
import {
  SUPPORTED_ALGORITHMS,
  careerPathSearchSchema,
} from "../src/features/career-path/schemas/careerPath.schema.js";
import { buildSchemaValidation } from "../src/lib/utils/mlSchema.js";
import {
  MAX_RESUME_PDF_BYTES,
  parseSkillsInput,
  validatePdfFile,
} from "../src/features/resume/schemas/resume.schema.js";
import {
  startQuizSchema,
  submitQuizSchema,
} from "../src/features/assessments/schemas/assessment.schema.js";
import {
  startInterviewFormSchema,
  toStartInterviewPayload,
  submitAnswerFormSchema,
  submitAnswerPayloadSchema,
} from "../src/features/interviews/schemas/interview.schema.js";
import {
  APPLICATION_STATUSES,
  jobFilterSchema,
  jobApplyFormSchema,
  toJobApplyPayload,
  formatSalaryRange,
  extractSavedJobRecord,
} from "../src/features/jobs/schemas/jobs.schema.js";
import {
  companyUpsertFormSchema,
  toCompanyUpsertPayload,
  getSafeExternalUrl,
} from "../src/features/companies/schemas/company.schema.js";
import {
  jobCreateFormSchema,
  toJobCreatePayload,
  jobUpdateFormSchema,
  toJobUpdatePayload,
  bulkApplicationStatusPayloadSchema,
  compareCandidatesPayloadSchema,
  filterRecruiterJobs,
  filterAndSortApplicants,
} from "../src/features/recruiter/schemas/recruiter.schema.js";
import {
  talentSearchSchema,
  extractUniqueBadges,
  filterAndSortTalent,
} from "../src/features/talent/schemas/talent.schema.js";
import {
  parseCommaList,
  scheduleSolveFormSchema,
  toScheduleSolvePayload,
  scheduleSaveFormSchema,
  toScheduleSavePayload,
} from "../src/features/scheduling/schemas/scheduling.schema.js";
import {
  startConversationSchema,
  sendMessageFormSchema,
  toSendMessagePayload,
  getCounterpartRoleLabel,
} from "../src/features/messaging/schemas/messaging.schema.js";
import {
  ASSIGNABLE_USER_ROLES,
  roleUpdateSchema,
  skillNodeCreateFormSchema,
  toSkillNodeCreatePayload,
  skillEdgeCreateSchema,
  careerRoleCreateFormSchema,
  toCareerRoleCreatePayload,
  flattenGroupedSkills,
} from "../src/features/admin/schemas/admin.schema.js";

test("Phase 2 & 3 schemas: personal, academic (0-10 CGPA), verification, and career path", () => {
  assert.equal(
    personalProfileSchema.safeParse({
      full_name: "Ada Lovelace",
      consent_save_history: true,
      consent_share_with_officers: false,
    }).success,
    true,
  );
  assert.equal(
    academicProfileSchema.safeParse({
      cgpa: "",
      internships: 1,
      projects: 2,
      certifications: 1,
      aptitude_score: 80,
      soft_skills_rating: 4.5,
      extracurricular_activities: "Yes",
      placement_training: "Yes",
      ssc_marks: 85,
      hsc_marks: 88,
    }).success,
    false,
  );
  assert.equal(
    academicProfileSchema.safeParse({
      cgpa: 8.6,
      internships: 1,
      projects: 2,
      certifications: 1,
      aptitude_score: 80,
      soft_skills_rating: 4.5,
      extracurricular_activities: "Yes",
      placement_training: "No",
      ssc_marks: 85,
      hsc_marks: 88,
    }).success,
    true,
  );
  assert.equal(
    verificationSubmitSchema.safeParse({
      university_name: "FAST NUCES",
      degree: "BS Computer Science",
      student_id_number: "22L-1234",
      batch_year: 2026,
      cgpa: 8.7,
    }).success,
    true,
  );
  assert.equal(
    verificationReviewSchema.safeParse({ decision: "approved", remarks: null })
      .success,
    true,
  );
  assert.deepEqual(
    SUPPORTED_ALGORITHMS.map((a) => a.value),
    ["astar", "ucs", "bfs", "greedy"],
  );
  assert.equal(
    careerPathSearchSchema.safeParse({
      role_slug: "backend-engineer",
      algorithm: "astar",
    }).success,
    true,
  );

  const dynamicSchema = buildSchemaValidation([
    { api_field: "cgpa", type: "float", hard_range: [0, 10] },
    { api_field: "placement_training", type: "enum", allowed_values: ["Yes", "No"] },
  ]);
  assert.equal(dynamicSchema.safeParse({ cgpa: 8.5, placement_training: "Yes" }).success, true);
  assert.equal(dynamicSchema.safeParse({ cgpa: 11, placement_training: "Yes" }).success, false);
  assert.equal(dynamicSchema.safeParse({ cgpa: "", placement_training: "Yes" }).success, false);
});

test("Phase 5 helpers: resume PDF validation and skill parsing", () => {
  assert.deepEqual(parseSkillsInput("Python, FastAPI\npython, SQL"), [
    "Python",
    "FastAPI",
    "SQL",
  ]);
  assert.equal(
    validatePdfFile({ name: "resume.pdf", type: "application/pdf", size: 1024 }),
    "",
  );
  assert.match(
    validatePdfFile({ name: "notes.txt", type: "text/plain", size: 100 }),
    /PDF/i,
  );
  assert.match(
    validatePdfFile({
      name: "huge.pdf",
      type: "application/pdf",
      size: MAX_RESUME_PDF_BYTES + 1,
    }),
    /10 MB/i,
  );
});

test("Phase 6 schemas: assessments & mock interviews", () => {
  assert.equal(startQuizSchema.safeParse({ topic: "python" }).success, true);
  assert.equal(
    startQuizSchema.safeParse({ topic: "python", extra: 1 }).success,
    false,
  );
  assert.equal(
    submitQuizSchema.safeParse({ topic: "sql", answers: { 1: 0 } }).success,
    true,
  );
  assert.equal(
    submitQuizSchema.safeParse({ topic: "sql", answers: {} }).success,
    false,
  );

  const ivPayload = toStartInterviewPayload(
    startInterviewFormSchema.parse({
      target_role: "Backend Engineer",
      skills_text: "Python, FastAPI",
      num_questions: "6",
      difficulty: "mixed",
    }),
  );
  assert.deepEqual(ivPayload.skills, ["Python", "FastAPI"]);
  assert.equal(
    submitAnswerFormSchema.safeParse({ answer_text: "   " }).success,
    false,
  );
  assert.equal(
    submitAnswerPayloadSchema.safeParse({
      question_id: 1,
      answer_text: "Answer",
      extra: 1,
    }).success,
    false,
  );
});

test("Phase 7 schemas: job board filters, apply payload, salary & saved job helpers", () => {
  assert.equal(APPLICATION_STATUSES.length, 6);
  assert.equal(
    jobFilterSchema.safeParse({
      q: "python",
      job_type: "internship",
      remote_type: "remote",
    }).success,
    true,
  );
  assert.equal(
    jobApplyFormSchema.safeParse({ resume_text: "too short", cover_letter: "" })
      .success,
    false,
  );
  assert.deepEqual(
    toJobApplyPayload(
      jobApplyFormSchema.parse({
        resume_text: "Experienced Python & React engineer with SQL projects.",
        cover_letter: "   ",
      }),
    ),
    {
      resume_text: "Experienced Python & React engineer with SQL projects.",
      cover_letter: null,
    },
  );
  assert.equal(formatSalaryRange(50000, 80000), "50,000 – 80,000");
  assert.equal(
    extractSavedJobRecord({ id: "s1", job_id: "j1", jobs: { id: "j1", title: "SWE" } })
      .job.title,
    "SWE",
  );
});

test("Phase 8 schemas: company upsert, job CRUD, ATS bulk & compare bounds", () => {
  assert.equal(getSafeExternalUrl("javascript:alert(1)"), null);
  assert.equal(getSafeExternalUrl("https://example.com"), "https://example.com");
  assert.deepEqual(
    toCompanyUpsertPayload(
      companyUpsertFormSchema.parse({
        company_name: "Acme",
        industry: "Software",
        website: "",
        headquarters: "Remote",
        company_size: "11-50",
        description: "Engineering tools company.",
      }),
    ).website,
    null,
  );
  assert.equal(
    jobCreateFormSchema.safeParse({
      title: "Engineer",
      company_name: "Acme",
      description: "Detailed description exceeding twenty chars.",
      skills_text: "Python",
      location: "Remote",
      job_type: "full_time",
      remote_type: "remote",
      min_salary: 100,
      max_salary: 50,
    }).success,
    false,
  );
  assert.equal(
    toJobCreatePayload(
      jobCreateFormSchema.parse({
        title: "Engineer",
        company_name: "Acme",
        description: "Detailed description exceeding twenty chars.",
        skills_text: "Python, SQL",
        location: "Remote",
        job_type: "full_time",
        remote_type: "remote",
        min_salary: "",
        max_salary: "",
      }),
    ).min_salary,
    null,
  );
  assert.equal(
    toJobUpdatePayload(
      jobUpdateFormSchema.parse({
        title: "Senior Engineer",
        description: "Updated description exceeding twenty chars.",
        skills_text: "React",
        location: "Hybrid",
        status: "paused",
      }),
    ).status,
    "paused",
  );
  assert.equal(
    bulkApplicationStatusPayloadSchema.safeParse({
      application_ids: ["a1"],
      status: "shortlisted",
      recruiter_notes: null,
    }).success,
    true,
  );
  assert.equal(
    compareCandidatesPayloadSchema.safeParse({ application_ids: ["a1"] }).success,
    false,
  );
  assert.equal(
    filterRecruiterJobs(
      [
        { id: "j1", recruiter_id: "u1" },
        { id: "j2", recruiter_id: "u2" },
      ],
      "u1",
      "recruiter",
    ).length,
    1,
  );
  assert.equal(
    filterAndSortApplicants(
      [
        { id: "1", status: "applied", ai_score: 60, rank: 2 },
        { id: "2", status: "shortlisted", ai_score: 90, rank: 1 },
      ],
      { statusFilter: "", sortBy: "rank_asc" },
    )[0].id,
    "2",
  );
});

test("Phase 9 schemas: talent directory, CSP scheduler, and messaging", () => {
  assert.equal(talentSearchSchema.safeParse({ q: "python" }).success, true);
  assert.deepEqual(
    extractUniqueBadges([{ verified_badges: ["sql", "python"] }]),
    ["python", "sql"],
  );
  assert.equal(
    filterAndSortTalent(
      [
        { student_id: "1", cgpa: 8.1 },
        { student_id: "2", cgpa: 9.4 },
      ],
      { sortBy: "cgpa_desc" },
    )[0].student_id,
    "2",
  );
  assert.deepEqual(parseCommaList("Mon 09:00, Mon 10:00, Mon 09:00"), [
    "Mon 09:00",
    "Mon 10:00",
  ]);
  const solvePayload = toScheduleSolvePayload(
    scheduleSolveFormSchema.parse({
      slot_order_text: "Mon 09:00",
      candidates: [
        {
          candidate_id: "c1",
          candidate_name: "Alice",
          rank: "1",
          available_slots_text: "Mon 09:00",
          rounds_text: "technical",
        },
      ],
      interviewers: [
        {
          interviewer_id: "i1",
          name: "Sam",
          qualified_rounds_text: "technical",
          available_slots_text: "Mon 09:00",
        },
      ],
      rooms: [
        {
          room_id: "r1",
          name: "Room A",
          available_slots_text: "Mon 09:00",
        },
      ],
    }),
  );
  assert.equal(solvePayload.candidates[0].rank, 1);
  assert.equal(
    toScheduleSavePayload(
      scheduleSaveFormSchema.parse({ title: "Tech Round", job_id: "" }),
      [{ slot: "Mon 09:00" }],
    ).job_id,
    null,
  );
  assert.equal(
    startConversationSchema.safeParse({ application_id: "app-1" }).success,
    true,
  );
  assert.deepEqual(
    toSendMessagePayload(sendMessageFormSchema.parse({ body: "  Hello  " })),
    { body: "Hello" },
  );
  assert.equal(
    getCounterpartRoleLabel({ student_id: "u1", recruiter_id: "u2" }, "u1"),
    "Recruiter",
  );
});

test("Phase 10 schemas: admin role updates, skill nodes, edges, and career roles", () => {
  assert.deepEqual(ASSIGNABLE_USER_ROLES, [
    "student",
    "placement_officer",
    "hr_demo",
    "admin",
  ]);
  assert.equal(roleUpdateSchema.safeParse({ role: "recruiter" }).success, false);
  assert.equal(roleUpdateSchema.safeParse({ role: "admin" }).success, true);

  const u1 = "11111111-1111-4111-8111-111111111111";
  const u2 = "22222222-2222-4222-8222-222222222222";
  assert.equal(
    skillEdgeCreateSchema.safeParse({ from_skill_id: u1, to_skill_id: u1 })
      .success,
    false,
  );
  assert.equal(
    skillEdgeCreateSchema.safeParse({ from_skill_id: u1, to_skill_id: u2 })
      .success,
    true,
  );
  assert.equal(
    toSkillNodeCreatePayload(
      skillNodeCreateFormSchema.parse({
        slug: "python-core",
        skill_name: "Python Core",
        category: "Backend",
        description: "",
        effort_weeks: "4",
        is_entry: true,
      }),
    ).description,
    null,
  );
  assert.equal(
    toCareerRoleCreatePayload(
      careerRoleCreateFormSchema.parse({
        slug: "ml-eng",
        role_name: "ML Engineer",
        description: "",
        goal_skill_id: u1,
        required_skill_ids: [u1, u2],
        is_active: true,
      }),
    ).required_skill_ids.length,
    2,
  );
  assert.equal(
    flattenGroupedSkills({ Backend: [{ id: u1, skill_name: "FastAPI" }] }).length,
    1,
  );
});
