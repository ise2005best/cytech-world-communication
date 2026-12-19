import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Builds a Sanity CDN URL, for places that need a plain URL (e.g. CSS backgrounds). */
export const urlFor = (source: SanityImageSource) => builder.image(source);
