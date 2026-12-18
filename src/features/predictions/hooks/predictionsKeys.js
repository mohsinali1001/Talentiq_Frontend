export const predictionsKeys = {
  all: ["predictions"],
  list: (filters = {}) => [...predictionsKeys.all, "list", filters],
  detail: (predictionId) => [
    ...predictionsKeys.all,
    "detail",
    predictionId,
  ],
};

export const modelsKeys = {
  all: ["models"],
  list: () => [...modelsKeys.all, "list"],
};
