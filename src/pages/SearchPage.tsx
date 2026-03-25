import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PROPERTIES, ALL_APARTMENT_IDS } from "@/lib/properties";
import { useAvailability } from "@/lib/smoobu";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import heroImg from "@/assets/hero-background.jpg";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const municipalities = [...new Set(PROPERTIES.map((p) => p.municipality))];

const SearchPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const checkIn = searchParams.get("checkIn") || undefined;
  const checkOut = searchParams.get("checkOut") || undefined;
  const guests = searchParams.get("guests") ?
  parseInt(searchParams.get("guests")!) :
  undefined;

  const hasSearch = !!checkIn && !!checkOut && !!guests;

  const [showFilters, setShowFilters] = useState(false);
  const [searchBarKey, setSearchBarKey] = useState(0);

  const [filterBeds, setFilterBeds] = useState<string>("any");
  const [filterEntireHome, setFilterEntireHome] = useState(false);
  const [filterBathroom, setFilterBathroom] = useState(false);
  const [filterLocation, setFilterLocation] = useState<string>("any");

  const activeFilterCount = [
  filterBeds !== "any",
  filterLocation !== "any",
  filterEntireHome,
  filterBathroom].
  filter(Boolean).length;

  const { data: availability, isLoading, error } = useAvailability(
    checkIn,
    checkOut,
    guests,
    ALL_APARTMENT_IDS
  );

  const filteredProperties = PROPERTIES.filter((prop) => {
    if (guests && prop.maxOccupancy < guests) return false;
    if (hasSearch && availability) {
      if (!availability.availableApartments?.includes(prop.id)) return false;
    }
    if (filterBeds !== "any" && prop.beds < parseInt(filterBeds)) return false;
    if (filterEntireHome && !prop.isEntireHome) return false;
    if (filterBathroom && !prop.hasPrivateBathroom) return false;
    if (filterLocation !== "any" && prop.municipality !== filterLocation) return false;
    return true;
  });

  const getPrice = (propertyId: number): string | undefined => {
    if (!availability?.prices) return undefined;
    const priceInfo = availability.prices[propertyId.toString()];
    return priceInfo ? `€${priceInfo.price}` : undefined;
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20">
        <img
          src={heroImg}
          alt=""
          className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />

         <div className="hero-overlay fixed inset-0" />

         <div className="relative z-20 container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto mb-8 relative">
            <SearchBar key={searchBarKey} compact onToggleFilters={() => setShowFilters(!showFilters)} filtersActive={showFilters} activeFilterCount={activeFilterCount} initialCheckIn={checkIn} initialCheckOut={checkOut} initialGuests={guests} />

            {showFilters && <div className="fixed inset-0 z-10" onClick={() => setShowFilters(false)} />}
            {showFilters &&
            <div className="absolute top-full left-0 right-0 mt-2 z-20 bg-card/95 backdrop-blur-md rounded-lg p-4 shadow-lg border border-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Min. Beds</Label>
                  <Select value={filterBeds} onValueChange={setFilterBeds}>
                    <SelectTrigger className="bg-background h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Location</Label>
                  <Select value={filterLocation} onValueChange={setFilterLocation}>
                    <SelectTrigger className="bg-background h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">{t("search.filterAny")}</SelectItem>
                      {municipalities.map((m) =>
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2 pt-5">
                  <Switch id="entire-home" checked={filterEntireHome} onCheckedChange={setFilterEntireHome} />
                  <Label htmlFor="entire-home" className="text-sm">{t("search.filterEntireHome")}</Label>
                </div>

                <div className="flex items-center gap-2 pt-5">
                  <Switch id="private-bath" checked={filterBathroom} onCheckedChange={setFilterBathroom} />
                  <Label htmlFor="private-bath" className="text-sm">{t("search.filterPrivateBathroom")}</Label>
                </div>
                </div>
                <div className="flex justify-end mt-3 pt-3 border-t border-border">
                  <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFilterBeds("any");
                    setFilterLocation("any");
                    setFilterEntireHome(false);
                    setFilterBathroom(false);
                    setSearchParams(params => { params.delete("checkIn"); params.delete("checkOut"); return params; });
                    setSearchBarKey(k => k + 1);
                  }}
                  className="text-xs text-muted-foreground hover:text-foreground">

                    {t("search.clearAllFilters")}
                  </Button>
                </div>
              </div>
            }
          </div>

          <h1 className="section-title text-primary-foreground text-center mb-4">
            {hasSearch ? t("search.availableProperties") : t("search.ourProperties")}
          </h1>

          {hasSearch &&
          <p className="text-center text-primary-foreground/70 text-sm mb-8">
              {checkIn} → {checkOut} · {guests} {guests && guests > 1 ? t("search.guests") : t("search.guest")}
            </p>
          }

          {isLoading &&
          <p className="text-center text-primary-foreground/70 mb-8">
              {t("search.checkingAvailability")}
            </p>
          }

          {error &&
          <p className="text-center text-destructive mb-8">
              {t("search.failedAvailability")}
            </p>
          }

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

export default SearchPage;
