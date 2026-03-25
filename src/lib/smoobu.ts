import { useQuery } from "@tanstack/react-query";

interface SmoobuAvailabilityResponse {
  availableApartments: number[];
  prices: Record<string, { price: number; currency: string }>;
  errorMessages: Record<string, { errorCode: number; message: string; minimumLengthOfStay: number }>;
}

const WORKER_BASE = "https://ninho-smoobu-worker.cidadealtruista.workers.dev";

async function workerPost<T>(path: string, payload: unknown): Promise<T> {
  const response = await fetch(`${WORKER_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Worker error: ${response.status}`);
  return response.json();
}

async function checkAvailability(
  arrivalDate: string,
  departureDate: string,
  guests: number,
  apartments: number[]
): Promise<SmoobuAvailabilityResponse> {
  return workerPost("/api/availability", { arrivalDate, departureDate, guests, apartments });
}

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
