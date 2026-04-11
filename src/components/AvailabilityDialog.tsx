import { useState, useMemo } from "react";
import { format, addDays, addMonths, startOfMonth, endOfMonth, eachDayOfInterval, isBefore, startOfDay } from "date-fns";
import { useTranslation } from "react-i18next";
import { useDateLocale } from "@/hooks/use-date-locale";
import { CalendarDays, Users, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useRates } from "@/hooks/use-smoobu";
import type { Property } from "@/lib/properties";
import type { DateRange } from "react-day-picker";

interface AvailabilityDialogProps {
  property: Property;
  children: React.ReactNode;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

const AvailabilityDialog = ({ property, children, initialCheckIn, initialCheckOut, initialGuests }: AvailabilityDialogProps) => {
  const { t } = useTranslation();
  const dateLocale = useDateLocale();
  const [open, setOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    if (initialCheckIn && initialCheckOut) {
      return { from: new Date(initialCheckIn), to: new Date(initialCheckOut) };
    }
    return undefined;
  });
  const [guests, setGuests] = useState(initialGuests || 2);
  const [childGuests, setChildGuests] = useState(0);

  // Fetch rates for 6 months ahead
  const today = startOfDay(new Date());
  const startDate = format(startOfMonth(today), "yyyy-MM-dd");
  const endDate = format(endOfMonth(addMonths(today, 5)), "yyyy-MM-dd");

  const { data: ratesData, isLoading: ratesLoading } = useRates(
    open ? startDate : undefined,
    open ? endDate : undefined,
    [property.id]
  );

  // Build set of unavailable dates and price map
  const { unavailableDates, priceMap } = useMemo(() => {
    const dates = new Set<string>();
    const prices = new Map<string, number | null>();
    if (!ratesData) return { unavailableDates: dates, priceMap: prices };

    const apartmentRates = ratesData[String(property.id)];
    if (!apartmentRates) return { unavailableDates: dates, priceMap: prices };

    for (const [dateStr, info] of Object.entries(apartmentRates)) {
      if (info.available === 0) {
        dates.add(dateStr);
      }
      prices.set(dateStr, info.price);
    }
    return { unavailableDates: dates, priceMap: prices };
  }, [ratesData, property.id]);

  const isDateDisabled = (date: Date) => {
    if (isBefore(date, today)) return true;
    const dateStr = format(date, "yyyy-MM-dd");
    return unavailableDates.has(dateStr);
  };

  const nights =
    dateRange?.from && dateRange?.to
      ? Math.round((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 60 * 60 * 24))
      : 0;

  // Check if all dates in the selected range are available & calculate total
  const { isRangeFullyAvailable, totalPrice } = useMemo(() => {
    if (!dateRange?.from || !dateRange?.to || nights < 1) return { isRangeFullyAvailable: false, totalPrice: 0 };
    const days = eachDayOfInterval({ start: dateRange.from, end: dateRange.to });
    let total = 0;
    // Check all days except checkout day
    for (let i = 0; i < days.length - 1; i++) {
      const dateStr = format(days[i], "yyyy-MM-dd");
      if (unavailableDates.has(dateStr)) return { isRangeFullyAvailable: false, totalPrice: 0 };
      const price = priceMap.get(dateStr);
      if (price != null) total += price;
    }
    return { isRangeFullyAvailable: true, totalPrice: total };
  }, [dateRange, nights, unavailableDates, priceMap]);

  const handleDateSelect = (range: DateRange | undefined) => {
    if (range?.from && !range?.to) {
      const nextDay = addDays(range.from, 1);
      const nextDayStr = format(nextDay, "yyyy-MM-dd");
      if (unavailableDates.has(nextDayStr)) {
        setDateRange({ from: range.from, to: nextDay });
        return;
      }
    }
    setDateRange(range);
  };

  const handleReset = () => {
    setDateRange(undefined);
    setGuests(2);
    setChildGuests(0);
  };

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) handleReset();
  };

  const bookingUrl = dateRange?.from && dateRange?.to
    ? `https://booking.smoobu.com/Ninho?apartmentId=${property.id}&arrivalDate=${format(dateRange.from, "dd/MM/yyyy")}&departureDate=${format(dateRange.to, "dd/MM/yyyy")}&adults=${guests}&children=${childGuests}&loadForCurrentDate=true`
    : "#";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="max-w-[95vw] sm:max-w-md overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-xl">{t("property.checkAvailability")}</DialogTitle>
          <p className="text-sm text-green2">{property.name}</p>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Calendar */}
          <div>
            <label className="text-sm font-medium text-almostblack mb-1.5 block">{t("property.selectYourDates")}</label>
            {ratesLoading ? (
              <div className="flex items-center justify-center gap-2 py-8 text-green2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-sm">{t("property.loadingAvailability")}</span>
              </div>
            ) : (
              <div className="flex justify-center h-[370px] sm:h-[480px] items-start">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={handleDateSelect}
                  numberOfMonths={1}
                  disabled={isDateDisabled}
                  fromDate={today}
                  toDate={endOfMonth(addMonths(today, 5))}
                  locale={dateLocale}
                  className={cn("p-3 pointer-events-auto rounded-lg border border-green3")}
                  classNames={{
                    head_cell: "text-green2 rounded-md w-9 sm:w-12 font-normal text-[0.75rem] sm:text-[0.8rem]",
                    cell: "h-10 w-9 sm:h-14 sm:w-12 text-center text-sm p-0 relative [&:has([aria-selected].day-range-start)]:rounded-l-md [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-yellow1/50 [&:has([aria-selected])]:bg-yellow1 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                    day: cn("h-10 w-9 sm:h-14 sm:w-12 p-0 font-normal aria-selected:opacity-100 inline-flex flex-col items-center justify-center rounded-md text-sm ring-offset-almostwhite transition-colors hover:bg-yellow1 hover:text-green1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green1 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"),
                    day_selected: "bg-green1 text-almostwhite hover:bg-green1 hover:text-almostwhite focus:bg-green1 focus:text-almostwhite",
                    day_today: "bg-yellow1 text-green1",
                    day_outside: "day-outside text-green2 opacity-50 aria-selected:bg-yellow1/50 aria-selected:text-green2 aria-selected:opacity-30",
                    day_disabled: "text-green2 opacity-50",
                    day_range_start: "day-range-start",
                    day_range_middle: "aria-selected:bg-yellow1 aria-selected:text-green1",
                    day_range_end: "day-range-end",
                    day_hidden: "invisible",
                  }}
                  modifiers={{
                    unavailable: (date: Date) => {
                      const dateStr = format(date, "yyyy-MM-dd");
                      return unavailableDates.has(dateStr);
                    },
                  }}
                  modifiersStyles={{
                    unavailable: {
                      textDecoration: "line-through",
                      opacity: 0.4,
                    },
                  }}
                  components={{
                    DayContent: ({ date }) => {
                      const dateStr = format(date, "yyyy-MM-dd");
                      const price = priceMap.get(dateStr);
                      const isUnavailable = unavailableDates.has(dateStr);
                      return (
                        <div className="flex flex-col items-center leading-tight">
                          <span>{date.getDate()}</span>
                          {!isUnavailable && price != null && (
                            <span className="hidden sm:block text-[9px] text-green2 font-normal leading-none">
                              €{price}
                            </span>
                          )}
                        </div>
                      );
                    },
                  }}
                />
              </div>
            )}
          </div>

          {/* Guest Selectors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-almostblack mb-1.5 block">{t("search.adults")}</label>
              <div className="flex items-center gap-2 border border-green3 rounded-md px-3 py-2">
                <Users className="h-4 w-4 text-green2 shrink-0" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="bg-transparent border-none outline-none text-almostblack text-sm flex-1"
                >
                  {Array.from({ length: property.maxOccupancy }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-almostblack mb-1.5 block">{t("search.children")}</label>
              <div className="flex items-center gap-2 border border-green3 rounded-md px-3 py-2">
                <Users className="h-4 w-4 text-green2 shrink-0" />
                <select
                  value={childGuests}
                  onChange={(e) => setChildGuests(Number(e.target.value))}
                  className="bg-transparent border-none outline-none text-almostblack text-sm flex-1"
                >
                  {Array.from({ length: property.maxOccupancy + 1 }, (_, i) => i).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Summary & Book */}
          {dateRange?.from && dateRange?.to && (
            <div className="space-y-3">
              <div className={cn(
                "rounded-lg p-4 flex items-start gap-3",
                isRangeFullyAvailable ? "bg-yellow1/20" : "bg-almostred/10"
              )}>
                <CalendarDays className={cn("h-5 w-5 mt-0.5 shrink-0", isRangeFullyAvailable ? "text-green-600" : "text-almostred")} />
                <div>
                  <p className="font-semibold text-almostblack">
                    {format(dateRange.from, "d MMM", { locale: dateLocale })} – {format(dateRange.to, "d MMM", { locale: dateLocale })}
                  </p>
                  <p className="text-sm text-green2">
                    {nights} {nights !== 1 ? t("search.nights") : t("search.night")}
                    {isRangeFullyAvailable && totalPrice > 0 && ` · €${totalPrice} ${t("property.total")}`}
                    {!isRangeFullyAvailable && ` · ${t("property.someDatesUnavailable")}`}
                  </p>
                  {isRangeFullyAvailable && totalPrice > 0 && (
                    <p className="text-xs text-green2/70">{t("search.feesApply")}</p>
                  )}
                </div>
              </div>

              {nights >= 1 && (
                <Button className="w-full gap-2" asChild>
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                    {t("property.bookNow")} <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              )}

              {!isRangeFullyAvailable && nights >= 1 && (
                <p className="text-xs text-green2 text-center">
                  {t("property.selectDifferentDates")}
                </p>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AvailabilityDialog;
