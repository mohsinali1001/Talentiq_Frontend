export const assessmentKeys = {
  all: ["assessments"],
  topics: () => [...assessmentKeys.all, "topics"],
  badges: () => [...assessmentKeys.all, "badges"],
};
