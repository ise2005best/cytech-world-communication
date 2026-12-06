import { Image, type ImageProps } from "next-sanity/image";

type SanityImageValue = {
  alt?: string | null;
  asset?: { _id: string; url: string } | null;
} & Record<string, unknown>;

type SanityImageProps = Omit<ImageProps, "src" | "alt"> & {
  image: SanityImageValue | null | undefined;
  /** Used when the image has no alt text of its own. */
  alt?: string;
};

/**
 * Renders an image from a Sanity query (with `asset->{_id, url, ...}`) through
 * next/image. Renders nothing if the image has no file.
 */
const SanityImage = ({ image, alt, ...props }: SanityImageProps) => {
  if (!image?.asset) return null;

  return (
    <Image
      {...props}
      src={image as ImageProps["src"]}
      alt={image.alt ?? alt ?? ""}
    />
  );
};

export default SanityImage;
