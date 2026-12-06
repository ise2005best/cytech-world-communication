"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PortfolioModal from "./portfolio-modal";
import SanityImage from "./sanity-image";
import type { PORTFOLIO_QUERY_RESULT } from "@/sanity/types";

type PortfolioSlide = NonNullable<
  NonNullable<PORTFOLIO_QUERY_RESULT>["projects"]
>[number];

const getServerSnapshot = () => 0;

const PortfolioCarousel = ({ slides }: { slides: PortfolioSlide[] }) => {
  // Desktop: instant content swap, driven by plain state, navigated via
  // the flanking chevrons.
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  const scrollTo = (index: number) => {
    setSelectedIndex(((index % slides.length) + slides.length) % slides.length);
  };
  const scrollNext = () => scrollTo(selectedIndex + 1);
  const scrollPrev = () => scrollTo(selectedIndex - 1);

  const activeSlide = slides[selectedIndex] ?? slides[0];

  // Mobile: a real swipeable Embla carousel with autoplay.
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: true }),
  ]);

  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = emblaApi.plugins()?.autoplay;
    if (!autoplay) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const syncAutoplay = () => {
      if (desktopQuery.matches) {
        autoplay.stop();
      } else {
        autoplay.play();
      }
    };

    syncAutoplay();
    desktopQuery.addEventListener("change", syncAutoplay);
    return () => desktopQuery.removeEventListener("change", syncAutoplay);
  }, [emblaApi]);

  const subscribe = useCallback(
    (callback: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", callback);
      emblaApi.on("reInit", callback);
      return () => {
        emblaApi.off("select", callback);
        emblaApi.off("reInit", callback);
      };
    },
    [emblaApi],
  );

  const getSnapshot = useCallback(
    () => emblaApi?.selectedScrollSnap() ?? 0,
    [emblaApi],
  );

  const mobileSelectedIndex = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const mobileScrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      emblaApi?.plugins()?.autoplay?.reset();
    },
    [emblaApi],
  );

  if (!activeSlide) return null;

  return (
    <div className="w-full">
      <div className="lg:flex hidden flex-col items-center gap-8 lg:flex-row group transition-all duration-300 hover:gap-0">
        <button
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="flex h-28 w-28 items-center justify-center"
        >
          <ChevronLeft size={100} strokeWidth={1} color="white" />
        </button>

        <div className="flex flex-col gap-4 lg:w-1/2">
          <h3 className="font-primary font-headings uppercase text-2xl lg:text-4xl font-semibold text-white">
            {activeSlide.title}
          </h3>
          <p className="font-primary text-base lg:text-2xl font-light text-white max-w-xl mt-8">
            {activeSlide.description}
          </p>
        </div>
        <div className="relative h-64 w-full overflow-hidden rounded-2xl lg:h-150 lg:w-1/2 transition-[height] duration-300 group-hover:h-160">
          <SanityImage
            image={activeSlide.image}
            alt={activeSlide.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover  "
          />
        </div>
        <button
          onClick={scrollNext}
          aria-label="Next slide"
          className="flex h-28 w-28 items-center justify-center"
        >
          <ChevronRight size={100} strokeWidth={1} color="white" />
        </button>
      </div>

      <div className="lg:hidden">
        <div
          className="relative h-[50vh] w-full overflow-hidden border-y border-gray-500 border-dashed"
          ref={emblaRef}
         
        >
          <div className="flex h-full">
            {slides.map((slide) => (
              <div
                key={slide._id}
                className="relative h-full min-w-0 flex-[0_0_100%]"
              >
                <SanityImage
                  image={slide.image}
                  alt={slide.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  onClick={() => setOpenModal(true)}
                />
                <div className="pointer-events-none absolute inset-x-0 top-10 px-6 ">
                  <h3 className="font-primary font-headings uppercase text-2xl font-semibold text-white">
                    {slide.title}
                  </h3>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-10 px-6 pb-6 pt-16">
                  <p className={`font-primary text-sm font-light text-white/80 mt-2 line-clamp-3`}>
                    {slide.description}
                  </p>
                  <button
                    className="pointer-events-auto font-primary text-sm font-light text-white/80 mt-2 underline"
                    onClick={() => setOpenModal(true)}
                  >
                    {openModal ? "Show Less" : "Show More"}
                  </button>
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                  <div className="hidden max-lg:flex items-center gap-2">
                    {slides.map((slide, index) => (
                      <button
                        key={slide._id}
                        onClick={() => mobileScrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === mobileSelectedIndex
                            ? "w-3 p-2 border border-white"
                            : "w-2 bg-[#949494]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {slides[mobileSelectedIndex] && (
        <PortfolioModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          title={slides[mobileSelectedIndex].title}
          description={slides[mobileSelectedIndex].description ?? ""}
          image={slides[mobileSelectedIndex].image}
        />
      )}
    </div>
  );
};

export default PortfolioCarousel;
