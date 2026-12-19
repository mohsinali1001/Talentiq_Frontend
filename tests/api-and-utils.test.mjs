import test from "node:test";
import assert from "node:assert/strict";
import { normalizeResponse } from "../src/lib/api/response.js";
import { normalizeApiError } from "../src/lib/api/errors.js";
import { applyServerValidationErrors } from "../src/lib/utils/formErrors.js";
import {
  formatDate,
  formatDateTime,
  formatRoleLabel,
} from "../src/lib/utils/formatters.js";
import { getSafePostLoginPath } from "../src/features/auth/utils/redirect.js";

test("normalizeResponse unwraps { success, data, meta } envelope and preserves blobs", () => {
  const unwrapped = normalizeResponse({
    config: {},
    data: { success: true, data: [{ id: 1 }], meta: { total: 1, page: 1 } },
  });
  assert.deepEqual(unwrapped.data, [{ id: 1 }]);
  assert.deepEqual(unwrapped.meta, { total: 1, page: 1 });

  const blobPayload = new Blob(["csv,row"], { type: "text/csv" });
  const blobRes = normalizeResponse({
    config: { responseType: "blob" },
    data: blobPayload,
  });
  assert.equal(blobRes.data, blobPayload);
});

test("normalizeApiError extracts nested backend error envelope, 409, and 422 details", () => {
  const conflict = normalizeApiError({
    response: {
      status: 409,
      data: {
        success: false,
        error: {
          code: "ALREADY_VERIFIED",
          message: "Student already verified.",
          details: null,
        },
      },
    },
  });
  assert.equal(conflict.status, 409);
  assert.equal(conflict.code, "ALREADY_VERIFIED");
  assert.equal(conflict.message, "Student already verified.");

  const validation = normalizeApiError({
    response: {
      status: 422,
      data: {
        error: {
          code: "VALIDATION_ERROR",
          message: "Request validation failed.",
          details: [{ field: "cgpa", message: "Ensure <= 10" }],
        },
      },
    },
  });
  assert.equal(validation.status, 422);
  assert.equal(validation.details.length, 1);

  const network = normalizeApiError({ code: "ERR_NETWORK" });
  assert.match(network.message, /Unable to connect to the server/i);
});

test("applyServerValidationErrors maps known fields to setError", () => {
  const calls = [];
  const summary = applyServerValidationErrors(
    {
      normalized: {
        message: "Request validation failed.",
        details: [
          { field: "cgpa", message: "CGPA must be <= 10." },
          { field: "unknown_field", message: "Ignored" },
          { field: "body", message: "Ignored" },
        ],
      },
    },
    (field, opts) => calls.push({ field, opts }),
    ["cgpa", "internships"],
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].field, "cgpa");
  assert.equal(calls[0].opts.message, "CGPA must be <= 10.");
  assert.equal(summary, "Please review the highlighted fields and try again.");
});

test("formatters handle roles and valid/invalid dates safely", () => {
  assert.equal(formatRoleLabel("placement_officer"), "Placement Officer");
  assert.equal(formatRoleLabel("hr_demo"), "HR Demo");
  assert.equal(formatRoleLabel(null), "Account");
  assert.equal(formatDate(null), "—");
  assert.notEqual(formatDateTime("2026-12-19T10:00:00Z"), "—");
});

test("getSafePostLoginPath allows safe internal routes and blocks open redirects", () => {
  assert.equal(
    getSafePostLoginPath({ from: { pathname: "/app/jobs/saved", search: "?tab=1", hash: "" } }),
    "/app/jobs/saved?tab=1",
  );
  assert.equal(getSafePostLoginPath({ from: "//evil.example" }), "/dashboard");
  assert.equal(getSafePostLoginPath({ from: "https://evil.example" }), "/dashboard");
  assert.equal(getSafePostLoginPath({ from: { pathname: "/login" } }), "/dashboard");
  assert.equal(getSafePostLoginPath(null), "/dashboard");
});
