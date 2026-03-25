import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { getFeaturedReviews } from "@/lib/reviews";
import { getPropertyById } from "@/lib/properties";

const TestimonialCarousel = () => {
  const { t, i18n } = useTranslation();
  const reviews = getFeaturedReviews(6);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-10">{t("testimonials.title")}</h2>
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {reviews.map((r, i) => {
                const property = getPropertyById(r.propertyId);
                return (
                  <div
                    key={i}
                    className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-4"
                  >
                    <div className="bg-card rounded-lg p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex gap-0.5">
                            {Array.from({ length: r.rating }).map((_, j) => (
                              <Star
                                key={j}
                                className="h-4 w-4 fill-accent text-accent"
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground capitalize">
                            {r.source === "booking" ? "Booking.com" : "Airbnb"}
                          </span>
                        </div>
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          "{t(r.textKey)}"
                        </p>
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <div className="text-xs text-muted-foreground">
                          — {r.author}
                          <br />
                          {new Date(r.date).toLocaleDateString(i18n.language, {
                            month: "long",
                            year: "numeric",
                          })}
                        </div>
                        {property && (
                          <span className="text-xs text-muted-foreground italic">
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
            className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg opacity-80 hover:opacity-100 hidden md:flex"
            onClick={scrollNext}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
