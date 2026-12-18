
export function normalizeResponse(response) {
  if (
    response.config?.responseType === "blob" ||
    response.data instanceof Blob
  ) {
    return response;
  }

  const payload = response.data;

  if (
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    typeof payload.success === "boolean" &&
    Object.prototype.hasOwnProperty.call(payload, "data")
  ) {
    response.data = payload.data;

    if (Object.prototype.hasOwnProperty.call(payload, "meta")) {
      response.meta = payload.meta;
    }
  }

  return response;
}
