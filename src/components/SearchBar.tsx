import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { useDateLocale } from "@/hooks/use-date-locale";
import { Search, CalendarDays, Users, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { DateRange } from "react-day-picker";

interface SearchBarProps {
  compact?: boolean;
  onToggleFilters?: () => void;
  filtersActive?: boolean;
  activeFilterCount?: number;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

const SearchBar = ({ compact = false, onToggleFilters, filtersActive, activeFilterCount, initialCheckIn, initialCheckOut, initialGuests }: SearchBarProps) => {
  const navigate = useNavigate();
  const dateLocale = useDateLocale();
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    if (initialCheckIn) {
      return {
        from: new Date(initialCheckIn),
        to: initialCheckOut ? new Date(initialCheckOut) : undefined,
      };
    }
    return undefined;
  });
  const initialAdults = initialGuests && initialGuests > 0 ? Math.min(initialGuests, 8) : 2;
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(0);

  const totalGuests = adults;

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (dateRange?.from) params.set("checkIn", format(dateRange.from, "yyyy-MM-dd"));
    if (dateRange?.to) params.set("checkOut", format(dateRange.to, "yyyy-MM-dd"));
    params.set("guests", totalGuests.toString());
    params.set("children", children.toString());
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className={`glass-card ${compact ? "p-3" : "p-4 md:p-6"} flex flex-col md:flex-row items-stretch md:items-center gap-4`}>
      <div className="flex items-center justify-center flex-1 min-w-0">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "w-max font-normal gap-2 px-6 h-auto py-1 whitespace-nowrap",
                "justify-center text-center",
                !dateRange && "text-green2"
              )}
            >
              <CalendarDays className="h-4 w-4 shrink-0" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <span className="text-sm">
                    {format(dateRange.from, "d MMM", { locale: dateLocale })} – {format(dateRange.to, "d MMM", { locale: dateLocale })}
                  </span>
                ) : (
                  <span className="text-sm">{format(dateRange.from, "d MMM", { locale: dateLocale })}</span>
                )
              ) : (
                <span className="text-sm">{t("search.checkIn")} — {t("search.checkOut")}</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="center" side="bottom" avoidCollisions={false}>
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
              disabled={(date) => date < new Date()}
              initialFocus
              locale={dateLocale}
              className={cn("p-3 pointer-events-auto")}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex items-center justify-center flex-1">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className="justify-start text-left font-normal gap-2 px-6 h-auto py-1"
          >
            <Users className="h-4 w-4 shrink-0 text-green2" />
            <span className="text-sm">
              {adults} {adults > 1 ? t("search.adults") : t("search.adult")}, {children} {children !== 1 ? t("search.children") : t("search.child")}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56 p-4" align="center" side="bottom">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-almostblack">{t("search.adults")}</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setAdults(Math.max(1, adults - 1))} disabled={adults <= 1}>-</Button>
                <span className="text-sm w-4 text-center">{adults}</span>
                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setAdults(Math.min(8, adults + 1))} disabled={adults >= 8}>+</Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-almostblack">{t("search.children")}</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setChildren(Math.max(0, children - 1))} disabled={children <= 0}>-</Button>
                <span className="text-sm w-4 text-center">{children}</span>
                <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setChildren(Math.min(6, children + 1))} disabled={children >= 6}>+</Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
      </div>

      <div className="flex items-center gap-2 justify-center md:justify-end">
        {onToggleFilters && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleFilters}
            className={cn("shrink-0 relative px-8", filtersActive && "text-green1")}
            title="Filters"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilterCount && activeFilterCount > 0 ? (
              <span className="absolute -top-1 -right-1 bg-yellow1 text-green1 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>
        )}

        <Button
          onClick={handleSearch}
          className="bg-green1 hover:bg-green1/90 px-10 text-almostwhite gap-2"
        >
          <Search className="h-4 w-4" />
          {t("search.search")}
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;
