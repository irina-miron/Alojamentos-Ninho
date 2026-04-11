import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { getFeaturedReviews, getReviewsByProperty } from "@/lib/reviews";
import { getPropertyById } from "@/lib/properties";

const TestimonialCarousel = ({ propertyId }: { propertyId?: number } = {}) => {
  const { t, i18n } = useTranslation();
  const reviews = propertyId ? getReviewsByProperty(propertyId) : getFeaturedReviews(10);

  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true, skipSnaps: false },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback(() => {
    if (emblaApi) setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (reviews.length === 0) return null;

  return (
    <section className={propertyId ? "mb-8" : "py-16 bg-almostwhite"}>
      <div className={propertyId ? "" : "container mx-auto px-4"}>
        <h2 className="section-title mb-10 text-center">{t("reviews.title")}</h2>
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {reviews.map((r, i) => {
                const property = getPropertyById(r.propertyId);
                return (
                  <div
                    key={i}
                    className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-4 h-[220px]"
                  >
                    <div className="bg-yellow3 rounded-lg p-6 flex flex-col justify-between h-full overflow-hidden">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex gap-0.5">
                          {Array.from({ length: r.rating }).map((_, j) => (
                            <Star
                              key={j}
                              className="h-4 w-4 fill-yellow1 text-yellow1"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-almostwhite text-green2 capitalize">
                          {r.source === "booking" ? "Booking.com" : "Airbnb.com"}
                        </span>
                      </div>
                      <div className="flex-1 flex items-center overflow-hidden">
                        <p className="text-sm text-almostblack/80 leading-relaxed line-clamp-4">
                          "{t(r.textKey)}"
                        </p>
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <div className="text-xs text-green2">
                          — {r.author}
                          <br />
                          {new Date(r.date).toLocaleDateString(i18n.language, {
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                        {property && !propertyId && (
                          <span className="text-xs text-green2 italic">
                            {property.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="absolute -left-2 md:-left-6 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute -right-2 md:-right-6 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
            onClick={scrollNext}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex justify-center items-center gap-1.5 mt-6 h-4">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`rounded-full transition-all ${
                index === selectedIndex ? "w-1.5 h-1.5 bg-green1" : "w-1 h-1 bg-green2/30"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
