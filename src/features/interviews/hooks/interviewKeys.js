export const interviewKeys = {
  all: ["interviews"],
  history: () => [...interviewKeys.all, "history"],
  detail: (sessionId) => [...interviewKeys.all, "detail", sessionId],
};
