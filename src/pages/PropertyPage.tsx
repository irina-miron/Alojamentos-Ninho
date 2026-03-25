import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPropertyBySlug } from "@/lib/properties";
import { getReviewsByProperty } from "@/lib/reviews";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, BedDouble, Bath, Home, Star, ChevronDown, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { ImageGallery } from "@/components/ImageGallery";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ReviewsCarousel = ({ reviews }: { reviews: ReturnType<typeof getReviewsByProperty> }) => {
  const { t, i18n } = useTranslation();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true, skipSnaps: false },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="mb-8">
      <h2 className="section-title mb-4">{t("reviews.title")}</h2>
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {reviews.map((r, i) => (
              <div key={i} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-4">
                <div className="bg-card rounded-lg p-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} className="h-3.5 w-3.5 fill-accent text-accent" />
                        ))}
                      </div>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {r.source === "booking" ? "Booking.com" : "Airbnb"}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed mb-2">"{t(r.textKey)}"</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    — {r.author},{" "}
                    {new Date(r.date).toLocaleDateString(i18n.language, { month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
            ))}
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
    </section>
  );
};

const PropertyPage = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const property = slug ? getPropertyBySlug(slug) : undefined;
  const reviews = property ? getReviewsByProperty(property.id) : [];
  const [showMore, setShowMore] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 container mx-auto px-4 py-8 pb-24">
        <Link
          to="/search"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> {t("property.backToProperties")}
        </Link>

        {!property && (
          <p className="text-destructive">{t("property.notFound")}</p>
        )}

        {property && (
          <>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {property.name}
            </h1>
            <p className="text-muted-foreground mb-6">
              {property.municipality} · {t("property.license")}: {property.license}
            </p>

            <ImageGallery images={property.images} altPrefix={property.name} />

            <section className="mb-8">
              <h2 className="section-title mb-4">{t("property.aboutProperty")}</h2>
              <div className="bg-card rounded-lg p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t("property.maxOccupancy")}</p>
                      <p className="font-semibold">{property.maxOccupancy} {t("property.guestsLabel")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t("property.bedsLabel")}</p>
                      <p className="font-semibold">{property.beds}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t("property.bathroom")}</p>
                      <p className="font-semibold">{property.hasPrivateBathroom ? t("property.private") : t("property.shared")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t("property.type")}</p>
                      <p className="font-semibold">{property.isEntireHome ? t("property.entireHome") : t("property.sharedHome")}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowMore(!showMore)}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-foreground hover:text-foreground transition-colors"
                >
                  {showMore ? t("property.seeLess") : t("property.seeMore")}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showMore ? "rotate-180" : ""}`} />
                </button>

                {showMore && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4 animate-fade-in">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t("property.description", {
                        municipality: property.municipality,
                        type: property.isEntireHome ? t("property.entireHome").toLowerCase() : t("property.privateRoom"),
                        maxOccupancy: property.maxOccupancy,
                        beds: property.beds,
                        bedWord: property.beds === 1 ? t("property.bed") : t("property.beds"),
                        bathroom: property.hasPrivateBathroom ? t("property.aBathroom") : t("property.sharedBathroomFacilities"),
                      })}
                    </p>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-3">{t("property.amenitiesFeatures")}</h3>
                      <p className="text-sm text-foreground/80">
                        {[t("property.freeWifi"), t("property.airConditioning"), t("property.smartTv"), t("property.fullyEquippedKitchen"), t("property.washingMachine"), t("property.selfCheckIn")].join(" · ")}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2">{t("property.houseRules")}</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t("property.rule1")}</li>
                        <li>• {t("property.rule2")}</li>
                        <li>• {t("property.rule3")}</li>
                        <li>• {t("property.rule4")}</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Location */}
            <section className="mb-8">
              <h2 className="section-title mb-4">{t("property.location")}</h2>
              <div className="bg-card rounded-lg p-6 shadow-sm">
                <p className="text-foreground">{property.municipality}, Portugal</p>
              </div>
            </section>

            {/* Reviews carousel */}
            {reviews.length > 0 && (
              <ReviewsCarousel reviews={reviews} />
            )}

            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 z-40">
              <div className="container mx-auto flex items-center justify-between">
                <p className="text-lg font-bold">{property.name}</p>
                <a
                  href={`https://booking.smoobu.com/Ninho?apartmentId=${property.id}&loadForCurrentDate=true`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 gap-2">
                    {t("property.checkAvailability")} <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="pb-32" />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default PropertyPage;
