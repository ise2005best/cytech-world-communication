import type { Metadata } from "next";

/** Page metadata from a page's SEO fields. The canonical path stays in code. */
export function pageMetadata(
  seo: { title?: string | null; description?: string | null } | null | undefined,
  canonical: string,
): Metadata {
  return {
    title: seo?.title ?? undefined,
    description: seo?.description ?? undefined,
    alternates: { canonical },
  };
}
