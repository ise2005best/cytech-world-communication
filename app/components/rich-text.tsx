import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/sanity/types";

type RichTextProps = {
  value: RichTextValue | null | undefined;
  /** Classes for each paragraph. */
  className?: string;
  /** Classes for bold text. */
  strongClassName?: string;
};

/** Renders the Studio's paragraphs-and-bold text as <p> elements. */
const RichText = ({ value, className, strongClassName }: RichTextProps) => (
  <>
    {value?.map((block) => (
      <p key={block._key} className={className}>
        {block.children?.map((span) =>
          span.marks?.includes("strong") ? (
            <strong key={span._key} className={strongClassName}>
              {span.text}
            </strong>
          ) : (
            <Fragment key={span._key}>{span.text}</Fragment>
          ),
        )}
      </p>
    ))}
  </>
);

export default RichText;
