import Button from "./button";
import type { CtaBand as CtaBandValue } from "@/sanity/types";

/** The grey call-to-action band at the bottom of the inner pages. */
const CtaBand = ({ cta }: { cta: CtaBandValue | null | undefined }) => {
  if (!cta) return null;

  return (
    <div className="py-10 bg-[#ACACAC] md:py-14">
      <div className="mx-6 flex flex-col max-w-5xl gap-6 md:mx-36 md:gap-10">
        <h3 className="font-primary font-headings text-2xl uppercase text-white md:text-3xl">
          {cta.heading}
        </h3>
        <p className="font-primary font-body-wide text-base text-white md:text-2xl">
          {cta.body}
        </p>
        <Button href={cta.button.href}>{cta.button.label}</Button>
      </div>
    </div>
  );
};

export default CtaBand;
