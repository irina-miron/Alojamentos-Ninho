import { useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getPropertyBySlug } from "@/lib/properties";
import { Button } from "@/components/ui/button";
import { type LucideIcon, ArrowLeft, MapPin, Users, BedDouble, Bath, Home, ChevronDown, Wifi, Wind, Tv, Tv2, UtensilsCrossed, WashingMachine, ShieldCheck, Check, Flame, Globe, Droplets, Ban, Snowflake, Coffee, Shirt, ChefHat, Monitor, KeyRound, ArrowUpDown, Car, Waves, Dumbbell, TreePine, Sun, Baby, Heart, Zap } from "lucide-react";

const amenityIcons: Record<string, LucideIcon> = {
  towelsBedSheets: BedDouble,
  soapToiletPaper: Droplets,
  tv: Tv,
  cableTv: Tv2,
  airConditioning: Wind,
  heating: Flame,
  kitchen: UtensilsCrossed,
  internet: Globe,
  wifi: Wifi,
  hairDryer: Zap,
  balcony: Sun,
  terrace: Sun,
  shampoo: Droplets,
  noSmoking: Ban,
  microwave: Zap,
  diningTable: UtensilsCrossed,
  smartTv: Monitor,
  coatHangers: Shirt,
  cookingEquipment: ChefHat,
  coffeeMaker: Coffee,
  freezer: Snowflake,
  kettle: Coffee,
  washingMachine: WashingMachine,
  selfCheckIn: KeyRound,
  elevator: ArrowUpDown,
  parking: Car,
  pool: Waves,
  gym: Dumbbell,
  garden: TreePine,
  patio: Sun,
  bbq: Flame,
  crib: Baby,
  highChair: Baby,
  petsAllowed: Heart,
  dishwasher: Droplets,
  oven: Flame,
  ironIroningBoard: Shirt,
  iron: Shirt,
  dryer: Wind,
};
import AvailabilityDialog from "@/components/AvailabilityDialog";
import { ImageGallery } from "@/components/ImageGallery";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const PropertyPage = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const initialCheckIn = searchParams.get("checkIn") || undefined;
  const initialCheckOut = searchParams.get("checkOut") || undefined;
  const initialGuests = searchParams.get("guests") ? parseInt(searchParams.get("guests")!) : undefined;
  const property = slug ? getPropertyBySlug(slug) : undefined;
  const [showMore, setShowMore] = useState(false);

  const amenities = [
    { icon: Wifi, label: t("property.freeWifi") },
    { icon: Wind, label: t("property.airConditioning") },
    { icon: Tv, label: t("property.smartTv") },
    { icon: UtensilsCrossed, label: t("property.fullyEquippedKitchen") },
    { icon: WashingMachine, label: t("property.washingMachine") },
    { icon: ShieldCheck, label: t("property.selfCheckIn") },
  ];

  return (
    <div className="min-h-screen bg-almostwhite">
      <Header />
      <div className="pt-20 container mx-auto px-4 py-8">
        <Link
          to="/search"
          className="inline-flex items-center gap-1 text-green2 hover:text-green1 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> {t("property.backToProperties")}
        </Link>

        {!property && (
          <p className="text-almostred">{t("property.notFound")}</p>
        )}

        {property && (
          <>
            <div className="flex items-center gap-3 flex-wrap mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-green1">
                {property.name}
              </h1>
              <span className="flex items-center gap-1 text-green2 text-3xl md:text-4xl">
                <MapPin className="h-7 w-7 md:h-9 md:w-9 shrink-0" />
                {property.municipality}
              </span>
            </div>

            <ImageGallery images={property.images} altPrefix={property.name} />

            <section className="mb-8">
              <h2 className="section-title mb-4 text-center">{t("property.aboutProperty")}</h2>
              <div className="bg-yellow3 rounded-lg p-6 space-y-6">

                {/* Quick stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-yellow1 shrink-0" />
                    <div>
                      <p className="text-xs text-green2">{t("property.maxOccupancy")}</p>
                      <p className="font-semibold">{property.maxOccupancy} {t("property.guestsLabel")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="h-5 w-5 text-yellow1 shrink-0" />
                    <div>
                      <p className="text-xs text-green2">{t("property.bedsLabel")}</p>
                      <p className="font-semibold">{property.beds}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-yellow1 shrink-0" />
                    <div>
                      <p className="text-xs text-green2">{t("property.bathroom")}</p>
                      <p className="font-semibold">{property.hasPrivateBathroom ? t("property.private") : t("property.shared")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-yellow1 shrink-0" />
                    <div>
                      <p className="text-xs text-green2">{t("property.type")}</p>
                      <p className="font-semibold">{property.isEntireHome ? t("property.entireHome") : t("property.sharedHome")}</p>
                    </div>
                  </div>
                </div>

                {/* Amenities + house rules — expandable */}
                <button
                  onClick={() => setShowMore(!showMore)}
                  className="inline-flex items-center gap-1 text-sm font-medium text-green1 transition-colors"
                >
                  {showMore ? t("property.seeLess") : t("property.seeMore")}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showMore ? "rotate-180" : ""}`} />
                </button>

                {showMore && (
                  <div className="pt-2 border-t border-green3 space-y-4 animate-fade-in">
                    <p className="text-sm text-green2 leading-relaxed">
                      {t(`property.desc.${property.slug}`, {
                        defaultValue: property.description ?? t("property.description", {
                          municipality: property.municipality,
                          type: property.isEntireHome ? t("property.entireHome").toLowerCase() : t("property.privateRoom"),
                          maxOccupancy: property.maxOccupancy,
                          beds: property.beds,
                          bedWord: property.beds === 1 ? t("property.bed") : t("property.beds"),
                          bathroom: property.hasPrivateBathroom ? t("property.aBathroom") : t("property.sharedBathroomFacilities"),
                        }),
                      })}
                    </p>
                    <div>
                      <h3 className="text-sm font-semibold text-green1 mb-3">{t("property.amenitiesFeatures")}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {(property.amenities
                          ? property.amenities.map((key) => ({ key, label: t(`property.amenity.${key}`), Icon: amenityIcons[key] ?? Check }))
                          : amenities.map(({ icon: Icon, label }) => ({ key: label, label, Icon }))
                        ).map(({ key, label, Icon }) => (
                          <div key={key} className="flex items-center gap-2 text-sm text-almostblack/80">
                            <Icon className="h-4 w-4 text-yellow1 shrink-0" />
                            {label}
                          </div>
                        ))}
                      </div>
                    </div>
                    {property.notes && (
                      <div>
                        <h3 className="text-sm font-semibold text-green1 mb-2 flex items-center gap-2">
                          <Car className="h-4 w-4 text-yellow1" />
                          {t("property.parking")}
                        </h3>
                        <ul className="text-sm text-green2 space-y-2">
                          {property.notes.map((note) => (
                            <li key={note.title}>
                              <span className="font-medium text-almostblack">{note.title}: </span>
                              {note.content}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-semibold text-green1 mb-2">{t("property.houseRules")}</h3>
                      <ul className="text-sm text-green2 space-y-1">
                        <li>• {t("property.rule1")}</li>
                        <li>• {t("property.rule2")}</li>
                        <li>• {t("property.rule3")}</li>
                        <li>• {t("property.rule4")}</li>
                      </ul>
                    </div>
                    <p className="text-xs text-green2/60">{t("property.license")}: {property.license}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Location & Amenities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <section>
                <h2 className="section-title mb-4 text-center">{t("property.location")}</h2>
                <div className="bg-yellow3 rounded-lg overflow-hidden h-[300px] shadow-sm">
                  <iframe
                    title="Property Location"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={property.location
                      ? `https://maps.google.com/maps?q=${property.location.lat},${property.location.lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`
                      : `https://maps.google.com/maps?q=${encodeURIComponent(`${property.name}, ${property.municipality}, Portugal`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
                    }
                  />
                </div>
              </section>

              {property.transport && (
                <section>
                  <h2 className="section-title mb-4 text-center">{t("property.publicTransportation")}</h2>
                  <div className="bg-yellow3 rounded-lg p-6 h-[300px] shadow-sm overflow-y-auto flex flex-col justify-center">
                    <ul className="space-y-4">
                      {property.transport.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <div className="h-6 w-6 rounded-full bg-yellow1/20 flex items-center justify-center shrink-0 mt-0.5 text-xs">
                            {item.emoji}
                          </div>
                          <div>
                            <p className="font-medium text-almostblack text-sm">{item.title}</p>
                            {item.lines.map((line, i) => (
                              <p key={i} className="text-xs text-green2">{line}</p>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}
            </div>

            {/* Reviews carousel */}
            <TestimonialCarousel propertyId={property.id} />

            {/* FAQ */}
            <section className="mb-8">
              <h2 className="section-title mb-6 text-center">{t("faq.title")}</h2>
              <div className="bg-yellow3 rounded-lg p-4">
                <Accordion type="multiple" className="w-full">
                  {([
                    { cat: "cat1", qs: [1, 2] },
                    { cat: "cat2", qs: [3, 4, 5] },
                    { cat: "cat3", qs: [6, 7, 8, 9] },
                    { cat: "cat4", qs: [10, 11, 12] },
                    { cat: "cat5", qs: [13, 14, 15] },
                    { cat: "cat6", qs: [16, 17] },
                  ] as { cat: string; qs: number[] }[]).map(({ cat, qs }) => (
                    <AccordionItem key={cat} value={cat}>
                      <AccordionTrigger className="text-green1 font-semibold text-left text-sm">
                        {t(`faq.${cat}`)}
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-1">
                          {qs.map(n => (
                            <div key={n}>
                              <p className="font-medium text-almostblack text-sm mb-1">{t(`faq.q${n}`)}</p>
                              <p className="text-green2 text-sm whitespace-pre-line">{t(`faq.a${n}`)}</p>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            <div className="fixed bottom-0 left-0 right-0 bg-almostwhite border-t border-green3 p-4 z-40">
              <div className="container mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-2">
                <p className="text-lg font-bold text-center sm:text-left">{property.name}</p>
                <AvailabilityDialog property={property} initialCheckIn={initialCheckIn} initialCheckOut={initialCheckOut} initialGuests={initialGuests}>
                  <Button className="w-full sm:w-auto bg-green1 hover:bg-green1/90 text-almostwhite text-lg px-8">
                    {t("property.checkAvailability")}
                  </Button>
                </AvailabilityDialog>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer extraBottomPadding />
      <BackToTop />
    </div>
  );
};

export default PropertyPage;
