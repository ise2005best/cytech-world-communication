"use client";
import Carousel from "./carousel";
import Button from "./button";
import RichText from "./rich-text";
import SanityImage from "./sanity-image";
import { motion } from "motion/react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { X } from "lucide-react";
import type { HOME_QUERY_RESULT } from "@/sanity/types";

export default function HomeContent({
  content,
}: {
  content: NonNullable<HOME_QUERY_RESULT>;
}) {
  const { intro, scaleCard, partners, distribution, equipment, cta } = content;
  const partnerLogos = partners?.logos ?? [];

  return (
    <div className="bg-[#0F0F0F]">
      <Carousel slides={content.heroSlides ?? []} />
      {intro && (
        <div className="flex flex-col justify-center items-start py-12 mx-6 md:py-32 md:mx-36">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-6 md:gap-12"
          >
            <h3 className="font-primary font-head uppercase text-4xl md:text-7xl max-w-4xl font-semibold text-white ">
              {intro.heading}
            </h3>

            {intro.button && (
              <Button href={intro.button.href} variant="outline">
                {intro.button.label}
              </Button>
            )}
            <div className="flex flex-col leading-8">
              <RichText
                value={intro.body}
                className="font-primary font-body text-base md:text-2xl text-white max-w-5xl"
              />
            </div>
          </motion.div>
        </div>
      )}
      {scaleCard && (
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center mx-6 gap-6 md:mb-24 mb-10 md:flex-row md:ml-12 md:mr-0"
        >
          <div className="bg-[#F0EFEF] pl-6 pr-6 py-8 w-full flex flex-col gap-6 rounded-2xl max-w-2xl md:pl-12 md:pr-0 md:py-14 md:w-[40%]">
            <h4 className="font-primary font-subheadings text-2xl max-w-md uppercase text-black">
              {scaleCard.heading}
            </h4>
            <p className="font-primary font-body-wider text-base max-w-md text-black">
              {scaleCard.body}
            </p>
            {scaleCard.button && (
              <Button href={scaleCard.button.href}>
                {scaleCard.button.label}
              </Button>
            )}
          </div>
          <div className="relative flex h-64 min-w-0 w-full flex-row gap-4 overflow-x-auto snap-x snap-mandatory md:h-auto md:w-auto md:flex-1">
            {scaleCard.gallery?.map((image) => (
              <div
                key={image._key}
                className="relative h-full w-[75%] shrink-0 snap-start"
              >
                <SanityImage
                  image={image}
                  fill
                  sizes="50vw"
                  className="rounded-xl object-cover"
                />
              </div>
            ))}
          </div>
        </motion.div>
      )}
      {partners && (
        <div className="flex flex-col justify-center items-start gap-6 py-10 bg-[#ACACAC] md:gap-10 md:py-14">
          <div className="flex flex-col mx-6 gap-6 md:mx-36">
            <h4 className="font-primary font-headings text-2xl uppercase text-white md:text-4xl">
              {partners.heading}
            </h4>
            <p className="font-primary font-body-wide text-base text-white md:text-2xl">
              {partners.body}
            </p>
          </div>

          <div className="w-full overflow-hidden">
            <div className="animate-marquee flex w-max flex-row flex-nowrap items-center gap-6 hover:[animation-play-state:paused] md:gap-12">
              {[...partnerLogos, ...partnerLogos].map((partner, index) => (
                <div
                  key={`${partner._key}-${index}`}
                  className="flex h-28 shrink-0 items-center justify-center md:h-24 w-32"
                >
                  <SanityImage
                    image={partner.logo}
                    alt={partner.name}
                    width={2160}
                    className="md:h-fit h-full w-full object-contain "
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {distribution && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start mx-6 py-10 md:mt-20 mt-10 gap-6 md:mx-auto md:py-14 lg:max-w-7xl xl:max-w-4/5"
        >
          <h3 className="font-primary font-headings text-2xl uppercase text-white md:text-[40px] max-w-4xl">
            {distribution.heading}
          </h3>
          <p className="font-primary font-body-wide text-base text-white md:text-2xl max-w-6xl">
            {distribution.body}
          </p>
          {distribution.button && (
            <Button href={distribution.button.href}>
              {distribution.button.label}
            </Button>
          )}
        </motion.div>
      )}

      {equipment && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:mt-10 flex flex-col mx-6 py-10 gap-6 md:mx-auto md:py-14 lg:max-w-7xl xl:max-w-4/5"
        >
          <h3 className="font-primary font-headings text-2xl uppercase text-white md:text-[40px]">
            {equipment.heading}
          </h3>
          <p className="font-primary font-body-wide text-base text-white md:text-2xl">
            {equipment.body}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {equipment.items?.map((item) => (
              <div
                key={item._key}
                className="group flex w-full flex-col gap-4 bg-black rounded-xl px-3 py-10 transition duration-300 md:max-w-135 lg:max-w-4xl"
              >
                <div className="flex flex-row items-center justify-between border-b border-dashed border-gray-500 pb-4">
                  <div className="flex flex-row gap-1 items-center">
                    <X className="w-6 h-6 max-md:hidden text-white transition duration-300 group-hover:text-primary" />
                    <h4 className="font-primary font-subheadings md:text-2xl text-xl uppercase text-white transition duration-300 group-hover:text-primary">
                      {item.heading}
                    </h4>
                  </div>

                  <div className="flex md:h-5 md:w-5 w-7 h-7 shrink-0 items-center justify-center rounded-sm border border-white transition duration-300 group-hover:border-primary">
                    <MdOutlineArrowOutward className="md:w-4 md:h-4 w-6 h-6 text-white transition duration-300 group-hover:text-primary" />
                  </div>
                </div>

                <p className="font-primary font-body md:text-xl text-base text-[#949494]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {cta && (
        <div className="py-10 bg-[#ACACAC] md:py-14">
          <div className="mx-6 flex flex-col max-w-5xl gap-6 md:mx-36 md:gap-10">
            <h3 className="font-primary font-headings text-2xl uppercase text-white md:text-[40px]">
              {cta.heading}
            </h3>
            <p className="font-primary font-body-wide text-base text-white md:text-2xl">
              {cta.body}
            </p>
            <Button href={cta.button.href}>{cta.button.label}</Button>
          </div>
        </div>
      )}
    </div>
  );
}
