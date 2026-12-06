"use client";

import { useCallback, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CiLocationOn } from "react-icons/ci";
import SanityImage from "./sanity-image";

export type CarouselSlide = {
  _key: string;
  title: string;
  location: string | null;
  image: React.ComponentProps<typeof SanityImage>["image"];
};

const getServerSnapshot = () => 0;

const Carousel = ({ slides }: { slides: CarouselSlide[] }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: true }),
  ]);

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

  const selectedIndex = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
    emblaApi?.plugins()?.autoplay?.reset();
  }, [emblaApi]);
  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
    emblaApi?.plugins()?.autoplay?.reset();
  }, [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      emblaApi?.plugins()?.autoplay?.reset();
    },
    [emblaApi],
  );

  const activeSlide = slides[selectedIndex];
  if (!activeSlide) return null;

  return (
    <div className="lg:h-screen h-[90vh] lg:px-5 lg:py-10 py-5 rounded-full w-full">
      <div className="relative h-full overflow-hidden lg:rounded-2xl lg:border lg:border-none">
        <div className="h-full overflow-hidden opacity-90 bg-[#1E1E1E]/37" ref={emblaRef}>
          <div className="flex h-full">
            {slides.map((slide) => (
              <div className="relative h-full min-w-0 flex-[0_0_100%] " key={slide._key}>
                <div className="relative h-full w-full">
                  <SanityImage
                    image={slide.image}
                    alt={slide.title}
                    fill
                    sizes="100vw"
                    loading="eager"
                    className="object-cover  "
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/4 md:bg-linear-to-t from-black/90 via-black/50 to-transparent px-6 pb-6 pt-6 md:top-auto md:bottom-0 md:translate-y-0 md:px-16 md:pb-8 md:pt-20">
          <h1 className="font-primary font-head uppercase md:text-[80px] wrap-break-word text-[38px] lg:max-w-4xl font-semibold text-white ">
            {activeSlide.title}
          </h1>
          <p className="font-primary font-caption md:text-sm text-xs text-white">
            <CiLocationOn className="inline-block mr-2 w-5 h-5 text-white" />
            {activeSlide.location}
          </p>

          <div className="mt-48 flex items-center justify-center md:mt-6 md:justify-between">
            <div className="pointer-events-auto flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide._key}
                  onClick={() => scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex
                      ? "w-3 p-2 border border-white"
                      : "w-2 bg-[#949494]"
                  }`}
                />
              ))}
            </div>

            <div className="pointer-events-auto flex max-md:hidden  items-center gap-32">
              <button
                onClick={scrollPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center text-white transition duration-300"
              >
                <ChevronLeft size={46} strokeWidth={1.5} />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition duration-300 hover:bg-white/40"
              >
                <ChevronRight size={46} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
