import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches the responses (see sanityFetch), so read straight from the
  // API rather than the CDN: after a publish, revalidation gets fresh content.
  useCdn: false,
  perspective: "published",
});

/** Every Sanity response is cached under this tag; /api/revalidate clears it. */
export const SANITY_CACHE_TAG = "sanity";

/**
 * Cached Sanity query. Content refreshes when the publish webhook calls
 * /api/revalidate, and at most an hour later as a fallback.
 */
export function sanityFetch<const QueryString extends string>(
  query: QueryString,
  params: QueryParams = {},
) {
  return client.fetch(query, params, {
    cache: "force-cache",
    next: { tags: [SANITY_CACHE_TAG], revalidate: 3600 },
  });
}
