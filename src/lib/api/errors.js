
const statusMessages = {
  401: "Your session has expired. Please sign in again.",
  403: "You do not have permission to perform this action.",
  404: "The requested resource was not found.",
  409: "This action conflicts with the current resource state.",
  422: "Some submitted information is invalid.",
  429: "Too many requests. Please wait before trying again.",
  500: "An unexpected server error occurred.",
  503: "The service is temporarily unavailable. Please try again later.",
};

export function normalizeApiError(error) {
  const status = error.response?.status ?? null;
  const payload = error.response?.data;
  const errorPayload =
    payload?.error && typeof payload.error === "object" ? payload.error : null;

  const message =
    errorPayload?.message ||
    payload?.message ||
    payload?.detail ||
    (status ? statusMessages[status] : null) ||
    (error.code === "ERR_NETWORK"
      ? "Unable to connect to the server. Check your connection and try again."
      : "An unexpected error occurred.");

  return {
    status,
    code: errorPayload?.code || payload?.code || null,
    message:
      typeof message === "string"
        ? message
        : "An unexpected error occurred.",
    details:
      errorPayload?.details ?? payload?.details ?? payload?.errors ?? null,
  };
}

export function attachNormalizedError(error) {
  error.normalized = normalizeApiError(error);
  return Promise.reject(error);
}
