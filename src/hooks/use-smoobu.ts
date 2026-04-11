import { useQuery } from "@tanstack/react-query";
import { checkAvailability, fetchCombinedOptions, fetchRates } from "@/lib/smoobu";

export function useAvailability(
  arrivalDate: string | undefined,
  departureDate: string | undefined,
  guests: number | undefined,
  apartments: number[]
) {
  return useQuery({
    queryKey: ["smoobu-availability", arrivalDate, departureDate, guests, apartments],
    queryFn: () => checkAvailability(arrivalDate!, departureDate!, guests!, apartments),
    enabled: !!arrivalDate && !!departureDate && !!guests && apartments.length > 0,
    staleTime: 2 * 60 * 1000,
  });
}

export function useRates(
  startDate: string | undefined,
  endDate: string | undefined,
  apartments: number[]
) {
  return useQuery({
    queryKey: ["smoobu-rates", startDate, endDate, apartments],
    queryFn: () => fetchRates(startDate!, endDate!, apartments),
    enabled: !!startDate && !!endDate && apartments.length > 0,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCombinedOptions(
  arrivalDate: string | undefined,
  departureDate: string | undefined,
  guests: number | undefined,
  apartments: (number | string)[]
) {
  return useQuery({
    queryKey: ["smoobu-combined", arrivalDate, departureDate, guests, apartments],
    queryFn: () => fetchCombinedOptions(arrivalDate!, departureDate!, guests!, apartments),
    enabled: !!arrivalDate && !!departureDate && !!guests && apartments.length > 0,
    staleTime: 2 * 60 * 1000,
  });
}
