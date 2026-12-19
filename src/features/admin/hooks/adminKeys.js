export const adminKeys = {
  all: ["admin"],
  summary: () => [...adminKeys.all, "summary"],
  students: (page = 1, pageSize = 10) => [
    ...adminKeys.all,
    "students",
    { page, pageSize },
  ],
  users: (page = 1, pageSize = 10) => [
    ...adminKeys.all,
    "users",
    { page, pageSize },
  ],
};
