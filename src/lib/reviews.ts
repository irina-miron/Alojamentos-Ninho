// Replace these placeholder reviews with real ones from Airbnb and Booking.com.
// Each review is linked to a property by its Smoobu ID.

export type ReviewSource = "airbnb" | "booking";

export interface Review {
  propertyId: number;
  textKey: string;
  author: string;
  date: string;
  rating: number;
  source: ReviewSource;
}

export const REVIEWS: Review[] = [
  {
    propertyId: 1728608,
    textKey: "reviews.r1",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "airbnb",
  },
  {
    propertyId: 1728608,
    textKey: "reviews.r2",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "booking",
  },
  {
    propertyId: 896560,
    textKey: "reviews.r3",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "booking",
  },
  {
    propertyId: 896560,
    textKey: "reviews.r4",
    author: "Author Name",
    date: "2024-01-15",
    rating: 5,
    source: "airbnb",
  },
  {
    propertyId: 163493,
    textKey: "reviews.r5",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "airbnb",
  },
  {
    propertyId: 163493,
    textKey: "reviews.r6",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "booking",
  },
  {
    propertyId: 163538,
    textKey: "reviews.r7",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "airbnb",
  },
  {
    propertyId: 163538,
    textKey: "reviews.r8",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "booking",
  },
  {
    propertyId: 2626783,
    textKey: "reviews.r9",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "airbnb",
  },
  {
    propertyId: 2510573,
    textKey: "reviews.r10",
    author: "Author Name",
    date: "2024-02-08",
    rating: 5,
    source: "booking",
    
  },
];

/** Get all reviews for a specific property */
export function getReviewsByProperty(propertyId: number): Review[] {
  return REVIEWS.filter((r) => r.propertyId === propertyId);
}

// Function to randomise the order of reviews for the home page
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Get featured reviews for the homepage testimonials (randomised) */
export function getFeaturedReviews(count = 6): Review[] {
  return shuffle(REVIEWS).slice(0, count);
}
