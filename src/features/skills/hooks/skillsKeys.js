export const skillsKeys = {
  all: ["skills"],
  catalogue: () => [...skillsKeys.all, "catalogue"],
  mine: () => [...skillsKeys.all, "mine"],
};
