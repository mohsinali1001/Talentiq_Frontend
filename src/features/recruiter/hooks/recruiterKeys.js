export const recruiterKeys = {
  all: ["recruiter"],
  overview: () => [...recruiterKeys.all, "overview"],
  applicants: (jobId) => [...recruiterKeys.all, "jobs", jobId, "applicants"],
};
