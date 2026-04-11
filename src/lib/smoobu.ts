import type { SmoobuAvailabilityResponse, CombinedOptionsResponse, SmoobuRatesResponse } from "@/types/smoobu";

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

export async function checkAvailability(
  arrivalDate: string,
  departureDate: string,
  guests: number,
  apartments: number[]
): Promise<SmoobuAvailabilityResponse> {
  return workerPost("/api/availability", { arrivalDate, departureDate, guests, apartments });
}

export async function fetchRates(
  startDate: string,
  endDate: string,
  apartments: number[]
): Promise<SmoobuRatesResponse> {
  const params = new URLSearchParams({ startDate, endDate });
  for (const id of apartments) {
    params.append("apartments[]", String(id));
  }
  const response = await fetch(`${WORKER_BASE}/api/rates?${params.toString()}`);
  if (!response.ok) throw new Error(`Worker error: ${response.status}`);
  const data = await response.json();
  // Worker wraps rates in { data: { ... } } — unwrap
  return data?.data ?? data;
}

export async function fetchCombinedOptions(
  arrivalDate: string,
  departureDate: string,
  guests: number,
  apartments: (number | string)[],
  maxSegments?: number
): Promise<CombinedOptionsResponse> {
  return workerPost("/api/combined-options", {
    arrivalDate,
    departureDate,
    guests,
    apartments: apartments.map(String),
    ...(maxSegments && { maxSegments }),
  });
}
