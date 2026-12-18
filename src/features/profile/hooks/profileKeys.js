export const profileKeys = {
  all: ["profile"],
  me: () => [...profileKeys.all, "me"],
  student: () => [...profileKeys.all, "student"],
};
