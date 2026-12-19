export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Missing environment variable: NEXT_PUBLIC_SANITY_DATASET",
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID",
);

function assertValue<T>(value: T | undefined, errorMessage: string): T {
  if (value === undefined || value === "") {
    throw new Error(errorMessage);
  }
  return value;
}

/**
 * Server-only token (viewer role) for reading drafts in draft mode.
 * Never prefix it with NEXT_PUBLIC_.
 */
export const readToken = process.env.SANITY_API_READ_TOKEN || "";

export const studioUrl = "/studio";
