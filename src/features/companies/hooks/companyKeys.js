export const companyKeys = {
  all: ["companies"],
  list: () => [...companyKeys.all, "list"],
  me: () => [...companyKeys.all, "me"],
};
