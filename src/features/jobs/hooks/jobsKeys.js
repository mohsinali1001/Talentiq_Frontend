export const jobsKeys = {
  all: ["jobs"],
  lists: () => [...jobsKeys.all, "list"],
  list: (filters = {}) => [
    ...jobsKeys.lists(),
    {
      q: typeof filters.q === "string" ? filters.q.trim() : "",
      job_type: filters.job_type || "",
      remote_type: filters.remote_type || "",
    },
  ],
  details: () => [...jobsKeys.all, "detail"],
  detail: (jobId) => [...jobsKeys.details(), jobId],
  saved: () => [...jobsKeys.all, "saved", "me"],
  applications: () => [...jobsKeys.all, "applications", "me"],
};
