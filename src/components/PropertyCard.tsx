import { useRef, useCallback, useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Users, BedDouble, Bath, Home, MapPin, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface PropertyCardProps {
  apartment: {
    id: number;
    name: string;
    slug: string;
    municipality?: string;
    maxOccupancy?: number;
    beds?: number;
    hasPrivateBathroom?: boolean;
    isEntireHome?: boolean;
    images?: string[];
  };
  totalPrice?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

const buildBookingUrl = (apartmentId: number, checkIn: string, checkOut: string, guests?: number) => {
  const from = new Date(checkIn);
  const to = new Date(checkOut);
  const arrivalDate = `${String(from.getDate()).padStart(2, "0")}/${String(from.getMonth() + 1).padStart(2, "0")}/${from.getFullYear()}`;
  const departureDate = `${String(to.getDate()).padStart(2, "0")}/${String(to.getMonth() + 1).padStart(2, "0")}/${to.getFullYear()}`;
  return `https://booking.smoobu.com/Ninho?apartmentId=${apartmentId}&arrivalDate=${arrivalDate}&departureDate=${departureDate}&adults=${guests || 2}&children=0&loadForCurrentDate=true`;
};

const PropertyCard = ({ apartment, totalPrice, checkIn, checkOut, guests }: PropertyCardProps) => {
  const { t } = useTranslation();
  const images = useMemo(() => {
    const imgs = apartment.images || [];
    if (imgs.length === 0) return imgs;
    const offset = apartment.id % imgs.length;
    return [...imgs.slice(offset), ...imgs.slice(0, offset)];
  }, [apartment.images, apartment.id]);

  const autoplayPlugin = useRef(
    Autoplay({ delay: 10000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, skipSnaps: false },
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

  const scrollPrev = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const linkParams = new URLSearchParams();
  if (checkIn) linkParams.set("checkIn", checkIn);
  if (checkOut) linkParams.set("checkOut", checkOut);
  if (guests) linkParams.set("guests", guests.toString());
  const queryString = linkParams.toString();
  const propertyUrl = `/property/${apartment.slug}${queryString ? `?${queryString}` : ""}`;

  const nights = checkIn && checkOut ?
  Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) :
  0;

  return (
    <div className="bg-yellow3 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="aspect-[4/3] bg-almostwhite overflow-hidden relative group">
        {images.length > 0 ? (
          <>
            <div className="overflow-hidden h-full" ref={emblaRef}>
              <div className="flex h-full">
                {images.map((src, index) => (
                  <div key={index} className="flex-[0_0_100%] min-w-0 h-full">
                    <img
                      src={src}
                      alt={`${apartment.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ))}
              </div>
            </div>
            {images.length > 1 && (
              <>
                <button
                  onClick={scrollPrev}
                  className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 bg-almostwhite/70 hover:bg-almostwhite/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4 text-green1" />
                </button>
                <button
                  onClick={scrollNext}
                  className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 bg-almostwhite/70 hover:bg-almostwhite/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4 text-green1" />
                </button>
                {(() => {
                  const total = scrollSnaps.length;
                  const MAX = 7;
                  let start = 0;
                  if (total > MAX) {
                    const half = Math.floor(MAX / 2);
                    start = Math.min(Math.max(selectedIndex - half, 0), total - MAX);
                  }
                  const visible = scrollSnaps.slice(start, start + Math.min(total, MAX));
                  return (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
                      {visible.map((_, i) => {
                        const index = start + i;
                        const isEdge = total > MAX && (i === 0 || i === visible.length - 1);
                        return (
                          <button
                            key={index}
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); emblaApi?.scrollTo(index); }}
                            className={`rounded-full transition-all ${
                              index === selectedIndex
                                ? "w-1.5 h-1.5 bg-white"
                                : isEdge
                                  ? "w-0.5 h-0.5 bg-white/30"
                                  : "w-1 h-1 bg-white/40"
                            }`}
                            aria-label={`Go to image ${index + 1}`}
                          />
                        );
                      })}
                    </div>
                  );
                })()}
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-green2 text-sm">Property Image</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-green1 mb-1 text-2xl">
          {apartment.name}
        </h3>
        {apartment.municipality &&
        <p className="text-sm mb-3 flex items-center gap-1 text-green2">
            <MapPin className="h-3.5 w-3.5" />
            {apartment.municipality}
          </p>
        }
        <div className="space-y-1 text-sm text-[#101818]">
          {apartment.maxOccupancy &&
          <div className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5" />
              <span className="font-extralight">
                {t("property.upTo")} {apartment.maxOccupancy} {apartment.maxOccupancy > 1 ? t("search.guests") : t("search.guest")}
              </span>
            </div>
          }
          {apartment.beds &&
          <div className="flex items-center gap-2">
              <BedDouble className="h-3.5 w-3.5" />
              <span className="font-extralight">{apartment.beds} {apartment.beds > 1 ? t("property.beds") : t("property.bed")}</span>
            </div>
          }
          <div className="flex items-center gap-2">
            <Home className="h-3.5 w-3.5" />
            <span className="font-extralight">{apartment.isEntireHome ? t("property.entireHome") : t("property.sharedHome")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="h-3.5 w-3.5" />
            <span className="font-extralight">{apartment.hasPrivateBathroom ? t("property.privateBathroom") : t("property.sharedBathroom")}</span>
          </div>
        </div>
        {totalPrice && checkIn && checkOut &&
        <p className="text-lg font-bold pt-3 text-almostblack">
            {totalPrice} <span className="text-sm font-normal text-green2">{t("property.forNights", { nights })}</span>
          </p>
        }
        <div className="flex gap-2 pt-3 mt-auto">
          <Link to={propertyUrl} className="flex-1">
            <Button className="w-full bg-green1 hover:bg-green1/90 text-almostwhite">
              {t("property.viewProperty")}
            </Button>
          </Link>
          {checkIn && checkOut &&
          <a
            href={buildBookingUrl(apartment.id, checkIn, checkOut, guests)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1">
            
              <Button variant="outline" className="w-full gap-1">
                {t("property.book")} <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          }
        </div>
      </div>
    </div>);

};

export default PropertyCard;