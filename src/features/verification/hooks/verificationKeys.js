export const verificationKeys = {
  all: ["verification"],
  me: () => [...verificationKeys.all, "me"],
  queue: (status = "") => [...verificationKeys.all, "queue", status],
};
