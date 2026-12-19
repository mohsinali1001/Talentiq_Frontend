export const talentKeys = {
  all: ["talent"],
  directory: (q = "") => [...talentKeys.all, "directory", q.trim()],
};
