
import { api } from "./client";

export function downloadBlob(blob, filename = "download") {
  if (!(blob instanceof Blob)) {
    throw new Error("The download response is not a valid Blob.");
  }

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
}

export function getFilenameFromResponse(response, fallback = "download") {
  const disposition = response.headers?.["content-disposition"];

  if (!disposition) {
    return fallback;
  }

  const encodedMatch = disposition.match(/filename\*=UTF-8''([^;]+)/i);

  if (encodedMatch?.[1]) {
    return decodeURIComponent(encodedMatch[1].replace(/"/g, ""));
  }

  const regularMatch = disposition.match(/filename="?([^"]+)"?/i);

  return regularMatch?.[1] || fallback;
}

export async function downloadApiFile(endpoint, filename = "download") {
  const response = await api.get(endpoint, {
    responseType: "blob",
  });

  downloadBlob(
    response.data,
    getFilenameFromResponse(response, filename),
  );

  return response;
}
