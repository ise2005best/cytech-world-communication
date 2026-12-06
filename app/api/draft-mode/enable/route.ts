/**
 * Opened by the Presentation tool in the Studio. Sanity checks that the request
 * comes from a logged-in editor, then this turns on Next.js draft mode so the
 * preview shows unpublished changes.
 */
import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/lib/client";
import { readToken } from "@/sanity/env";

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: readToken }),
});
