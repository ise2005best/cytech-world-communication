import { draftMode } from "next/headers";
import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId, readToken, studioUrl } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches the responses (see sanityFetch), so read straight from the
  // API rather than the CDN: after a publish, revalidation gets fresh content.
  useCdn: false,
  perspective: "published",
  stega: { enabled: false, studioUrl },
});

/** Every Sanity response is cached under this tag; /api/revalidate clears it. */
export const SANITY_CACHE_TAG = "sanity";

type SanityFetchOptions = {
  /**
   * In draft mode, text comes back with invisible markers that make it
   * click-to-edit in the Presentation tool. Turn them off for values that
   * aren't shown as text: metadata, link targets, form values.
   */
  stega?: boolean;
};

/**
 * Sanity query used by every page.
 *
 * Normally: published content, cached; refreshed when the publish webhook
 * calls /api/revalidate, and at most an hour later as a fallback.
 *
 * In draft mode (the Presentation tool): drafts, uncached, with click-to-edit
 * markers.
 */
export async function sanityFetch<const QueryString extends string>(
  query: QueryString,
  params: QueryParams = {},
  { stega = true }: SanityFetchOptions = {},
) {
  const { isEnabled: isDraftMode } = await draftMode();

  if (isDraftMode && readToken) {
    return client.fetch(query, params, {
      token: readToken,
      perspective: "drafts",
      stega,
      cache: "no-store",
    });
  }

  if (isDraftMode) {
    console.warn(
      "Draft mode is on but SANITY_API_READ_TOKEN is not set: showing published content.",
    );
  }

  return client.fetch(query, params, {
    stega: false,
    cache: "force-cache",
    next: { tags: [SANITY_CACHE_TAG], revalidate: 3600 },
  });
}
