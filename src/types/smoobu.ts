export interface SmoobuApartment {
  id: number;
  name: string;
}

export interface SmoobuApartmentDetails {
  id: number;
  name: string;
  location: {
    street: string;
    zip: string;
    city: string;
    country: string;
    latitude: string;
    longitude: string;
  };
  timeZone: string;
  rooms: {
    maxOccupancy: number;
    bedrooms: number;
    bathrooms: number;
    doubleBeds: number;
    singleBeds: number;
    sofaBeds: number | null;
    couches: number | null;
    childBeds: number | null;
    queenSizeBeds: number | null;
    kingSizeBeds: number | null;
  };
  equipments: string[];
  currency: string;
  price: {
    minimal: string;
    maximal: string;
  };
  type: {
    id: number;
    name: string;
  };
}

export interface SmoobuAvailabilityResponse {
  availableApartments: number[];
  prices: Record<string, { price: number; currency: string }>;
  errorMessages: Record<string, { errorCode: number; message: string; minimumLengthOfStay: number }>;
}

export interface CombinedOptionSegment {
  apartmentId: number;
  apartmentName: string;
  from: string;
  to: string;
  nights: number;
}

export interface CombinedOption {
  priceTotal: number;
  currency: string;
  score: number;
  switches: number;
  distance: number;
  segments: CombinedOptionSegment[];
}

export interface CombinedOptionsResponse {
  meta: {
    arrivalDate: string;
    departureDate: string;
    guests: number;
    generated: number;
    afterFilters: number;
    finalAfterPricing: number;
  };
  options: CombinedOption[];
}

export interface SmoobuRateDay {
  date: string;
  available: number; // 1 = available, 0 = not
  price: number;
  min_length_of_stay: number;
}

export interface SmoobuRatesResponse {
  [apartmentId: string]: {
    [date: string]: SmoobuRateDay;
  };
}
