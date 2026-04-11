import { useState, useRef, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PROPERTIES, ALL_APARTMENT_IDS, getPropertyById } from "@/lib/properties";
import { useAvailability, useCombinedOptions, useRates } from "@/hooks/use-smoobu";
import { eachDayOfInterval, format as formatDate } from "date-fns";
import type { SmoobuRatesResponse } from "@/types/smoobu";
import { AlertTriangle, ArrowRight, BedDouble, Users, Bath, Home, ExternalLink, MapPin, ChevronLeft, ChevronRight, ChevronDown, CalendarDays, X, SlidersHorizontal, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import heroImg from "@/assets/hero-background.jpg";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { CombinedOption, CombinedOptionSegment } from "@/types/smoobu";

const municipalities = [...new Set(PROPERTIES.map((p) => p.municipality))];

const SearchPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const checkIn = searchParams.get("checkIn") || undefined;
  const checkOut = searchParams.get("checkOut") || undefined;
  const guests = searchParams.get("guests") ?
  parseInt(searchParams.get("guests")!) :
  undefined;
  const children = searchParams.get("children") ?
  parseInt(searchParams.get("children")!) :
  undefined;

  const hasSearch = !!checkIn && !!checkOut && !!guests;

  const [searchBarKey, setSearchBarKey] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);



  const [filterBeds, setFilterBeds] = useState<number>(0);
  const [filterEntireHome, setFilterEntireHome] = useState(false);
  const [filterBathroom, setFilterBathroom] = useState(false);
  const [filterLocations, setFilterLocations] = useState<Set<string>>(new Set());
  const [collapsedOptions, setCollapsedOptions] = useState<Set<number>>(new Set());
  const toggleOption = (idx: number) =>
    setCollapsedOptions(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  const resetAll = () => {
    setFilterBeds(0);
    setFilterLocations(new Set());
    setFilterEntireHome(false);
    setFilterBathroom(false);
    setSearchParams(new URLSearchParams());
    setSearchBarKey(k => k + 1);
  };


  const { data: availability, isLoading, error } = useAvailability(
    checkIn,
    checkOut,
    guests,
    ALL_APARTMENT_IDS
  );

  const noDirectAvailability =
  hasSearch &&
  !isLoading &&
  !error &&
  availability && (
  !availability.availableApartments || availability.availableApartments.length === 0);

  const {
    data: combinedData,
    isLoading: combinedLoading,
    error: combinedError
  } = useCombinedOptions(
    noDirectAvailability ? checkIn : undefined,
    noDirectAvailability ? checkOut : undefined,
    noDirectAvailability ? guests : undefined,
    ALL_APARTMENT_IDS
  );

  const { data: ratesData } = useRates(
    noDirectAvailability ? checkIn : undefined,
    noDirectAvailability ? checkOut : undefined,
    ALL_APARTMENT_IDS
  );

  const filteredProperties = PROPERTIES.filter((prop) => {
    if (guests && prop.maxOccupancy < guests) return false;
    if (hasSearch && availability) {
      if (!availability.availableApartments?.includes(prop.id)) return false;
    }
    if (filterBeds > 0 && prop.beds < filterBeds) return false;
    if (filterEntireHome && !prop.isEntireHome) return false;
    if (filterBathroom && !prop.hasPrivateBathroom) return false;
    if (filterLocations.size > 0 && !filterLocations.has(prop.municipality)) return false;
    return true;
  });

  const getPrice = (propertyId: number): string | undefined => {
    if (!availability?.prices) return undefined;
    const priceInfo = availability.prices[propertyId.toString()];
    return priceInfo ? `€${priceInfo.price}` : undefined;
  };

  return (
    <div className="min-h-screen">
      {/* Single fixed background layer — avoids iOS Safari jitter from multiple fixed elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <Header />
      <div className="relative pt-20">
         <div className="relative z-20 container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto mb-8 relative">
            <SearchBar key={searchBarKey} compact initialCheckIn={checkIn} initialCheckOut={checkOut} initialGuests={guests} />

            {/* Mobile filter button */}
            <div className="md:hidden mt-3 flex items-center gap-2">
              <button
                onClick={() => setShowFilters(true)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm border transition-colors bg-yellow3/80 backdrop-blur text-green1 border-green3"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {(filterLocations.size > 0 || filterBeds > 0 || filterEntireHome || filterBathroom) &&
                  <span className="bg-green1 text-almostwhite text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {[filterLocations.size, filterBeds > 0 ? 1 : 0, filterEntireHome ? 1 : 0, filterBathroom ? 1 : 0].reduce((a, b) => a + b, 0)}
                  </span>
                }
              </button>
              <button
                onClick={() => { resetAll(); }}
                className="text-sm text-almostwhite underline hover:text-green2 transition-colors"
              >
                {t("search.clearAllFilters")}
              </button>
            </div>

            {/* Mobile filter popup */}
            {showFilters && (
              <div className="md:hidden fixed inset-0 z-50 flex items-center justify-center px-4">
                <div className="fixed inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
                <div className="relative w-full bg-yellow3 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-green1">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="p-1 rounded-full hover:bg-almostwhite"><X className="h-5 w-5" /></button>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    {municipalities.map((m) => {
                      const active = filterLocations.has(m);
                      return (
                        <button key={m} onClick={() => setFilterLocations(prev => { const next = new Set(prev); next.has(m) ? next.delete(m) : next.add(m); return next; })}
                          className={cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm border transition-colors select-none", active ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-almostwhite text-green1 border-green3")}
                        >
                          <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0", active ? "bg-almostwhite border-almostwhite" : "border-green2/50")}>
                            {active && <span className="text-green1 text-[10px] font-bold leading-none">✓</span>}
                          </span>
                          <MapPin className="h-4 w-4" />{m}
                        </button>
                      );
                    })}
                    <div className={cn("inline-flex items-center gap-3 rounded-full px-3 py-1.5 text-sm border transition-colors select-none w-44", filterBeds > 0 ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-almostwhite text-green1 border-green3")}>
                      <button onClick={() => setFilterBeds(Math.max(0, filterBeds - 1))} disabled={filterBeds <= 0} className="h-6 w-6 rounded-full border flex items-center justify-center text-sm hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed border-current shrink-0">−</button>
                      <BedDouble className="h-4 w-4 shrink-0" />
                      <span className="flex-1 text-center">{filterBeds === 0 ? "Beds" : `${filterBeds} bed${filterBeds > 1 ? "s" : ""}`}</span>
                      <button onClick={() => setFilterBeds(Math.min(3, filterBeds + 1))} disabled={filterBeds >= 3} className="h-6 w-6 rounded-full border flex items-center justify-center text-sm hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed border-current shrink-0">+</button>
                    </div>
                    <button onClick={() => setFilterEntireHome(!filterEntireHome)}
                      className={cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm border transition-colors select-none", filterEntireHome ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-almostwhite text-green1 border-green3")}
                    >
                      <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0", filterEntireHome ? "bg-almostwhite border-almostwhite" : "border-green2/50")}>
                        {filterEntireHome && <span className="text-green1 text-[10px] font-bold leading-none">✓</span>}
                      </span>
                      <Home className="h-4 w-4" />{t("search.filterEntireHome")}
                    </button>
                    <button onClick={() => setFilterBathroom(!filterBathroom)}
                      className={cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm border transition-colors select-none", filterBathroom ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-almostwhite text-green1 border-green3")}
                    >
                      <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0", filterBathroom ? "bg-almostwhite border-almostwhite" : "border-green2/50")}>
                        {filterBathroom && <span className="text-green1 text-[10px] font-bold leading-none">✓</span>}
                      </span>
                      <Bath className="h-4 w-4" />{t("search.filterPrivateBathroom")}
                    </button>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-green3">
                    <button onClick={() => { resetAll(); }}
                      className="text-sm text-green1 underline">{t("search.clearAllFilters")}</button>
                    <button onClick={() => setShowFilters(false)} className="bg-green1 text-almostwhite rounded-full px-6 py-1.5 text-sm font-medium">Done</button>
                  </div>
                </div>
              </div>
            )}

            {/* Airbnb-style filter pills — desktop only */}
            <div className="hidden md:flex flex-wrap gap-2 mt-3 items-center">
              {/* Location dropdown */}
              <div className="relative">
                {showLocationDropdown && <div className="fixed inset-0 z-10" onClick={() => setShowLocationDropdown(false)} />}
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm border transition-colors select-none", filterLocations.size > 0 ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-yellow3/80 backdrop-blur text-green1 border-green3 hover:border-green1")}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {filterLocations.size === 0 ? "Location" : [...filterLocations].join(", ")}
                  {filterLocations.size > 0 && <X className="h-3 w-3 opacity-60" onClick={(e) => { e.stopPropagation(); setFilterLocations(new Set()); }} />}
                </button>
                {showLocationDropdown &&
                <div className="absolute top-full left-0 mt-2 z-20 bg-yellow3/95 backdrop-blur-md rounded-lg py-2 shadow-lg border border-green3 min-w-[200px]">
                  {municipalities.map((m) => {
                    const active = filterLocations.has(m);
                    return (
                      <button key={m}
                        onClick={() => setFilterLocations(prev => { const next = new Set(prev); next.has(m) ? next.delete(m) : next.add(m); return next; })}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-almostwhite transition-colors"
                      >
                        <span className={cn("h-5 w-5 rounded border flex items-center justify-center shrink-0 transition-colors", active ? "bg-green1 border-green1" : "border-green2/50")}>
                          {active && <span className="text-almostwhite text-[10px] font-bold leading-none">✓</span>}
                        </span>
                        {m}
                      </button>
                    );
                  })}
                </div>}
              </div>

              {/* Beds +/- pill */}
              <div className={cn("inline-flex items-center gap-3 rounded-full px-3 py-1.5 text-sm border transition-colors select-none w-44", filterBeds > 0 ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-yellow3/80 backdrop-blur text-green1 border-green3")}>
                <button onClick={() => setFilterBeds(Math.max(0, filterBeds - 1))} disabled={filterBeds <= 0}
                  className="h-6 w-6 rounded-full border flex items-center justify-center text-sm hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed border-current shrink-0">−</button>
                <BedDouble className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-center">{filterBeds === 0 ? "Beds" : `${filterBeds} bed${filterBeds > 1 ? "s" : ""}`}</span>
                <button onClick={() => setFilterBeds(Math.min(3, filterBeds + 1))} disabled={filterBeds >= 3}
                  className="h-6 w-6 rounded-full border flex items-center justify-center text-sm hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed border-current shrink-0">+</button>
              </div>

              {/* Toggle pills */}
              <button
                onClick={() => setFilterEntireHome(!filterEntireHome)}
                className={cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm border transition-colors select-none", filterEntireHome ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-yellow3/80 backdrop-blur text-green1 border-green3 hover:border-green1")}
              >
                <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0 transition-colors", filterEntireHome ? "bg-almostwhite border-almostwhite" : "border-green2/50")}>
                  {filterEntireHome && <span className="text-green1 text-[10px] font-bold leading-none">✓</span>}
                </span>
                <Home className="h-4 w-4" />
                {t("search.filterEntireHome")}
              </button>
              <button
                onClick={() => setFilterBathroom(!filterBathroom)}
                className={cn("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm border transition-colors select-none", filterBathroom ? "bg-green1 text-almostwhite border-green1 font-medium" : "bg-yellow3/80 backdrop-blur text-green1 border-green3 hover:border-green1")}
              >
                <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center shrink-0 transition-colors", filterBathroom ? "bg-almostwhite border-almostwhite" : "border-green2/50")}>
                  {filterBathroom && <span className="text-green1 text-[10px] font-bold leading-none">✓</span>}
                </span>
                <Bath className="h-4 w-4" />
                {t("search.filterPrivateBathroom")}
              </button>

              {/* Clear all */}
              <button
                onClick={() => { resetAll(); }}
                className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm text-almostwhite underline hover:text-green1 transition-colors"
              >
                {t("search.clearAllFilters")}
              </button>
            </div>
          </div>
          {isLoading &&
          <p className="text-center text-almostwhite/70 my-4">
            {t("search.checkingAvailability")}
          </p>
          }

          {error &&
          <p className="text-center text-almostwhite/70 my-4">
            {t("search.failedAvailability")}
          </p>
          }

          {noDirectAvailability && combinedLoading &&
          <p className="text-center text-almostwhite/70 my-4">
            {t("search.noSingleProperty")}
          </p>
          }

          {noDirectAvailability && combinedError &&
          <p className="text-center text-almostwhite/70 my-4">
            {t("search.failedAvailability")}
          </p>
          }

          {/* Split-stay options — timeline layout */}
          {noDirectAvailability && combinedData?.options && combinedData.options.length > 0 &&
          <div className="max-w-5xl mx-auto w-full mt-4 pb-16 space-y-3">
            <div className="text-center mb-5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4">
              <div className="flex items-center justify-center gap-2">
                <Info className="h-4 w-4 text-almostwhite/70 shrink-0" />
                <p className="text-lg font-semibold text-almostwhite">{t("search.splitStayOptions")}</p>
              </div>
              <p className="text-sm text-almostwhite/70 mt-1">{t("search.splitStayDesc")}</p>
            </div>
            {combinedData.options.map((option, idx) => {
              const totalNights = option.segments.reduce((sum, s) => sum + s.nights, 0);
              const isCollapsed = collapsedOptions.has(idx);
              return (
                <div key={idx} className="bg-yellow3/90 backdrop-blur rounded-xl border border-green3 overflow-hidden shadow-sm">
                  {/* Option header — clickable to toggle */}
                  <button
                    onClick={() => toggleOption(idx)}
                    className="w-full px-4 py-3 border-b border-green3 flex items-center justify-between gap-3 hover:bg-yellow2/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-left">
                      <div className="bg-green2/15 border border-green2/30 px-3 py-2 rounded-lg self-start">
                        <p className="text-body font-medium">{t("search.option")} {idx + 1}</p>
                      <p className="text-sm text-green2">
                        {totalNights} {t("search.nights")} · {option.switches} {option.switches === 1 ? t("search.switch") : t("search.switches")}
                      </p>
                    </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="bg-green2/15 border border-green2/30 rounded-lg px-3 py-2 text-right">
                        <p className="text-2xl text-green1">Total: €{option.priceTotal}</p>
                        <p className="text-xs text-green2/80">~€{(option.priceTotal / totalNights).toFixed(0)}/{t("search.night")} · {t("search.feesIncluded")}</p>
                      </div>
                      <ChevronDown className={cn("h-4 w-4 text-green2 transition-transform duration-200", isCollapsed ? "" : "rotate-180")} />
                    </div>
                  </button>

                  {/* Collapsed preview */}
                  {isCollapsed && (
                    <div className="px-4 py-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      {option.segments.map((seg, i) => {
                        const prop = getPropertyById(Number(seg.apartmentId));
                        const name = seg.apartmentName || prop?.name || `Property ${seg.apartmentId}`;
                        return (
                          <span key={i} className="flex items-center gap-x-2 gap-y-1 flex-wrap">
                            <span className="font-medium text-almostblack">{name}</span>
                            <span className="inline-flex items-center bg-yellow2/50 border border-green3 rounded-md px-2 py-0.5 text-xs text-almostblack">
                              {formatDate(new Date(seg.from), "d MMM")} – {formatDate(new Date(seg.to), "d MMM")}
                            </span>
                            {i < option.segments.length - 1 && (
                              <ArrowRight className="h-3.5 w-3.5 text-green2 shrink-0" />
                            )}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Timeline segments */}
                  {!isCollapsed && <CombinedOptionCard option={option} guests={guests} ratesData={ratesData} />}

                  {/* Footer warning */}
                  {!isCollapsed && (
                    <div className="px-5 py-2.5 border-t border-green3 flex items-center gap-2 text-xs text-green2">
                      <AlertTriangle className="h-3.5 w-3.5 text-yellow1 shrink-0" />
                      {t("search.pleaseNote")} {t("search.splitStayNote")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          }

          {noDirectAvailability && combinedData?.options && combinedData.options.length === 0 &&
          <div className="text-center text-almostwhite/80 border border-green3/30 bg-yellow3/20 backdrop-blur rounded-lg p-6 max-w-5xl mx-auto w-full">
            <p className="text-lg font-semibold mb-2">{t("search.noOptionsFound")}</p>
            <p className="text-sm">{t("search.noOptionsDesc")}</p>
          </div>
          }

          {/* No results after filtering */}
          {hasSearch && !isLoading && !noDirectAvailability && filteredProperties.length === 0 &&
          <div className="text-center text-almostwhite/80 border border-green3/30 bg-yellow3/20 backdrop-blur rounded-lg p-6 max-w-5xl mx-auto w-full mt-4">
            <p className="text-lg font-semibold mb-2">{t("search.noOptionsFound")}</p>
            <p className="text-sm">{t("search.noOptionsDesc")}</p>
          </div>
          }

          {/* Direct availability results */}
          {filteredProperties.length > 0 &&
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto pb-8">
            {filteredProperties.map((prop) =>
            <PropertyCard
              key={prop.id}
              apartment={{
                id: prop.id,
                name: prop.name,
                slug: prop.slug,
                municipality: prop.municipality,
                maxOccupancy: prop.maxOccupancy,
                beds: prop.beds,
                hasPrivateBathroom: prop.hasPrivateBathroom,
                isEntireHome: prop.isEntireHome,
                images: prop.images
              }}
              totalPrice={getPrice(prop.id)}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests} />
            )}
          </div>
          }

          {/* Show all properties when no search */}
          {!hasSearch && filteredProperties.length === 0 &&
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto pb-16">
              {PROPERTIES.map((prop) =>
            <PropertyCard
              key={prop.id}
              apartment={{
                id: prop.id,
                name: prop.name,
                slug: prop.slug,
                municipality: prop.municipality,
                maxOccupancy: prop.maxOccupancy,
                beds: prop.beds,
                hasPrivateBathroom: prop.hasPrivateBathroom,
                isEntireHome: prop.isEntireHome
              }} />

            )}
            </div>
          }
        </div>
      </div>
      <Footer />
      <BackToTop />
    </div>);

};

function CombinedOptionCard({ option, guests, ratesData }: {option: CombinedOption;guests?: number;ratesData?: SmoobuRatesResponse;}) {
  const { t } = useTranslation();

  const getSegmentPrice = (seg: CombinedOptionSegment): number | null => {
    if (!ratesData) return null;
    const aptRates = ratesData[String(seg.apartmentId)];
    if (!aptRates) return null;
    const days = eachDayOfInterval({ start: new Date(seg.from), end: new Date(seg.to) });
    let total = 0;
    for (let i = 0; i < days.length - 1; i++) {
      const price = aptRates[formatDate(days[i], "yyyy-MM-dd")]?.price;
      if (price == null) return null;
      total += price;
    }
    return total;
  };

  const buildBookingUrl = (seg: CombinedOptionSegment) => {
    const from = new Date(seg.from);
    const to = new Date(seg.to);
    const arrivalDate = `${String(from.getDate()).padStart(2, "0")}/${String(from.getMonth() + 1).padStart(2, "0")}/${from.getFullYear()}`;
    const departureDate = `${String(to.getDate()).padStart(2, "0")}/${String(to.getMonth() + 1).padStart(2, "0")}/${to.getFullYear()}`;
    return `https://booking.smoobu.com/Ninho?apartmentId=${seg.apartmentId}&arrivalDate=${arrivalDate}&departureDate=${departureDate}&adults=${guests || 2}&children=0&loadForCurrentDate=true`;
  };

  return (
    <div className="px-4 py-4 space-y-0">
      {option.segments.map((seg, i) => {
        const property = getPropertyById(Number(seg.apartmentId));
        const name = seg.apartmentName || property?.name || `Property ${seg.apartmentId}`;
        const price = getSegmentPrice(seg);
        const fromDate = new Date(seg.from);
        const toDate = new Date(seg.to);
        const displayRange = `${formatDate(fromDate, "d MMM")} – ${formatDate(toDate, "d MMM")}`;

        return (
          <div key={i}>
            {/* Date label */}
            <div className="flex items-center gap-2 py-3 px-1">
              <span className="inline-flex items-center gap-1.5 bg-yellow2/50 border border-green3 rounded-md px-2.5 py-1 text-sm font-medium text-almostblack">
                <CalendarDays className="h-3.5 w-3.5 text-green2 shrink-0" />
                {displayRange}
              </span>
              <span className="text-sm text-green2">· {seg.nights} {seg.nights !== 1 ? t("search.nights") : t("search.night")}</span>
            </div>

            {/* Property card */}
            <div className="bg-almostwhite/70 border border-green3/30 rounded-lg overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <SegmentImageSlideshow images={property?.images || []} name={name} />
                <div className="flex flex-col justify-between p-4 flex-1 min-w-0">
                  {/* Details */}
                  <div className="min-w-0 flex flex-col gap-1 mb-4">
                    <p className="font-semibold text-almostblack truncate text-lg">{name}</p>
                    {property && (
                      <p className="text-sm text-green2 flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {property.municipality}
                      </p>
                    )}
                    <div className="flex flex-col gap-1 text-sm text-almostblack mt-1">
                      {property?.maxOccupancy && (
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 shrink-0" />
                          {t("search.upToGuests", { count: property.maxOccupancy })}
                        </span>
                      )}
                      {property?.beds && (
                        <span className="flex items-center gap-1.5">
                          <BedDouble className="h-3.5 w-3.5 shrink-0" />
                          {property.beds} {property.beds > 1 ? t("property.beds") : t("property.bed")}
                        </span>
                      )}
                      {property && (
                        <span className="flex items-center gap-1.5">
                          <Home className="h-3.5 w-3.5 shrink-0" />
                          {property.isEntireHome ? t("property.entireHome") : t("property.sharedHome")}
                        </span>
                      )}
                      {property && (
                        <span className="flex items-center gap-1.5">
                          <Bath className="h-3.5 w-3.5 shrink-0" />
                          {property.hasPrivateBathroom ? t("property.privateBathroom") : t("property.sharedBathroom")}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Price + buttons */}
                  <div className="flex flex-col gap-2">
                    {price != null && (
                      <div>
                        <p className="text-base font-semibold text-almostblack">€{price}</p>
                        <p className="text-xs text-green2">{t("search.feesApply")}</p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <a
                        href={`/property/${getPropertyById(Number(seg.apartmentId))?.slug ?? ""}?checkIn=${seg.from}&checkOut=${seg.to}&guests=${guests || 2}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button className="w-full bg-green1 hover:bg-green1/90 text-almostwhite text-sm">
                          {t("property.viewProperty")}
                        </Button>
                      </a>
                      <a
                        href={buildBookingUrl(seg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button variant="outline" className="w-full gap-1 text-sm">
                          {t("property.book")} <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline connector between segments */}
            {i < option.segments.length - 1 && (
              <div className="flex items-center gap-3 py-4 px-1">
                <div className="flex-1 h-px bg-green3" />
                <div className="flex items-center gap-1.5 text-xs text-green2 bg-yellow2/40 border border-green3 rounded-full px-3 py-1 shrink-0">
                  <ArrowRight className="h-3 w-3" />
                  {t("search.switch")} · {formatDate(toDate, "d MMM")}
                </div>
                <div className="flex-1 h-px bg-green3" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SegmentImageSlideshow({ images, name }: { images: string[]; name: string }) {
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

  if (images.length === 0) {
    return (
      <div className="w-full md:w-96 shrink-0 h-80 md:h-72 bg-almostwhite flex items-center justify-center rounded-lg">
        <span className="text-[10px] text-green2 text-center px-1">No image</span>
      </div>
    );
  }

  return (
    <div className="w-full md:w-96 md:shrink-0 md:aspect-auto md:h-80 aspect-[4/3] bg-almostwhite relative group overflow-hidden rounded-lg">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((src, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 h-full">
              <img
                src={src}
                alt={`${name} - ${index + 1}`}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <>
          {/* Arrows — desktop only, appear on hover */}
          <button
            onClick={scrollPrev}
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-almostwhite/80 hover:bg-almostwhite rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10 items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4 text-green1" />
          </button>
          <button
            onClick={scrollNext}
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-almostwhite/80 hover:bg-almostwhite rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10 items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4 text-green1" />
          </button>
          {/* Dot indicators — always visible */}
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
                            : "w-1 h-1 bg-white/50"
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
    </div>
  );
}

export default SearchPage;