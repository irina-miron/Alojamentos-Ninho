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
  // Ninho 424
  { propertyId: 1728608, textKey: "reviews.r1",  author: "Sarah M.",      date: "2025-11-10", rating: 5, source: "airbnb" },
  { propertyId: 1728608, textKey: "reviews.r2",  author: "João P.",       date: "2023-03-22", rating: 5, source: "booking" },
  { propertyId: 1728608, textKey: "reviews.r3",  author: "Marie L.",      date: "2022-07-14", rating: 5, source: "airbnb" },
  { propertyId: 1728608, textKey: "reviews.r4",  author: "Thomas K.",     date: "2021-08-03", rating: 4, source: "booking" },
  { propertyId: 1728608, textKey: "reviews.r5",  author: "Ana R.",        date: "2026-02-19", rating: 5, source: "airbnb" },

  // Ninho @ Francos
  { propertyId: 896560, textKey: "reviews.r6",  author: "Carlos F.",     date: "2019-06-01", rating: 5, source: "airbnb" },
  { propertyId: 896560, textKey: "reviews.r7",  author: "Emma T.",       date: "2022-04-15", rating: 5, source: "booking" },
  { propertyId: 896560, textKey: "reviews.r8",  author: "Lucas B.",      date: "2023-10-08", rating: 5, source: "airbnb" },
  { propertyId: 896560, textKey: "reviews.r9",  author: "Inês M.",       date: "2025-01-22", rating: 4, source: "booking" },
  { propertyId: 896560, textKey: "reviews.r10", author: "David R.",      date: "2020-08-17", rating: 5, source: "airbnb" },

  // Francos Q1
  { propertyId: 896563, textKey: "reviews.r11", author: "Amélie D.",     date: "2021-11-28", rating: 5, source: "booking" },
  { propertyId: 896563, textKey: "reviews.r12", author: "Pedro S.",      date: "2023-05-14", rating: 5, source: "airbnb" },
  { propertyId: 896563, textKey: "reviews.r13", author: "Rachel W.",     date: "2019-09-05", rating: 5, source: "booking" },
  { propertyId: 896563, textKey: "reviews.r14", author: "Maximilian H.", date: "2022-02-20", rating: 4, source: "airbnb" },
  { propertyId: 896563, textKey: "reviews.r15", author: "Sofia A.",      date: "2025-07-11", rating: 5, source: "booking" },

  // Francos Q2
  { propertyId: 896566, textKey: "reviews.r16", author: "Fatima C.",     date: "2026-01-05", rating: 5, source: "airbnb" },
  { propertyId: 896566, textKey: "reviews.r17", author: "Oliver N.",     date: "2020-11-02", rating: 4, source: "booking" },
  { propertyId: 896566, textKey: "reviews.r18", author: "Beatriz L.",    date: "2023-08-19", rating: 5, source: "airbnb" },
  { propertyId: 896566, textKey: "reviews.r19", author: "Vincent M.",    date: "2021-04-10", rating: 5, source: "booking" },
  { propertyId: 896566, textKey: "reviews.r20", author: "Catarina F.",   date: "2019-12-01", rating: 4, source: "airbnb" },

  // Francos Q3
  { propertyId: 896569, textKey: "reviews.r21", author: "Hugo P.",       date: "2022-11-20", rating: 5, source: "booking" },
  { propertyId: 896569, textKey: "reviews.r22", author: "Elsa K.",       date: "2025-03-15", rating: 5, source: "airbnb" },
  { propertyId: 896569, textKey: "reviews.r23", author: "Tiago M.",      date: "2020-06-28", rating: 4, source: "booking" },
  { propertyId: 896569, textKey: "reviews.r24", author: "Laura V.",      date: "2023-01-22", rating: 5, source: "airbnb" },
  { propertyId: 896569, textKey: "reviews.r25", author: "Nuno B.",       date: "2019-07-30", rating: 5, source: "booking" },

  // Ninho Santa Catarina
  { propertyId: 2626783, textKey: "reviews.r26", author: "Isabelle R.",  date: "2025-09-08", rating: 5, source: "airbnb" },
  { propertyId: 2626783, textKey: "reviews.r27", author: "Miguel A.",    date: "2023-11-18", rating: 5, source: "booking" },
  { propertyId: 2626783, textKey: "reviews.r28", author: "Hannah J.",    date: "2022-05-07", rating: 5, source: "airbnb" },
  { propertyId: 2626783, textKey: "reviews.r29", author: "Rodrigo F.",   date: "2021-09-01", rating: 5, source: "booking" },
  { propertyId: 2626783, textKey: "reviews.r30", author: "Camille B.",   date: "2026-03-12", rating: 5, source: "airbnb" },

  // Ninho Jardim
  { propertyId: 163493, textKey: "reviews.r31", author: "Andrew S.",     date: "2020-11-25", rating: 5, source: "airbnb" },
  { propertyId: 163493, textKey: "reviews.r32", author: "Margarida T.",  date: "2023-04-30", rating: 5, source: "booking" },
  { propertyId: 163493, textKey: "reviews.r33", author: "Stefan W.",     date: "2019-08-18", rating: 5, source: "airbnb" },
  { propertyId: 163493, textKey: "reviews.r34", author: "Filipa R.",     date: "2022-12-09", rating: 4, source: "booking" },
  { propertyId: 163493, textKey: "reviews.r35", author: "James O.",      date: "2025-06-25", rating: 5, source: "airbnb" },

  // Jardim Q1
  { propertyId: 163495, textKey: "reviews.r36", author: "Vera C.",       date: "2021-03-02", rating: 5, source: "booking" },
  { propertyId: 163495, textKey: "reviews.r37", author: "Nicolas P.",    date: "2024-11-08", rating: 5, source: "airbnb" },
  { propertyId: 163495, textKey: "reviews.r38", author: "Luísa M.",      date: "2019-10-22", rating: 5, source: "booking" },
  { propertyId: 163495, textKey: "reviews.r39", author: "Patrick D.",    date: "2023-02-15", rating: 4, source: "airbnb" },
  { propertyId: 163495, textKey: "reviews.r40", author: "Teresa B.",     date: "2022-08-28", rating: 5, source: "booking" },

  // Jardim Q2
  { propertyId: 163496, textKey: "reviews.r41", author: "Francisco L.",  date: "2025-11-30", rating: 5, source: "airbnb" },
  { propertyId: 163496, textKey: "reviews.r42", author: "Charlotte M.",  date: "2020-05-05", rating: 5, source: "booking" },
  { propertyId: 163496, textKey: "reviews.r43", author: "António S.",    date: "2023-07-12", rating: 4, source: "airbnb" },
  { propertyId: 163496, textKey: "reviews.r44", author: "Giulia R.",     date: "2019-03-03", rating: 5, source: "booking" },
  { propertyId: 163496, textKey: "reviews.r45", author: "Ben H.",        date: "2022-01-18", rating: 5, source: "airbnb" },

  // Jardim Q3
  { propertyId: 163503, textKey: "reviews.r46", author: "Marta F.",      date: "2026-02-10", rating: 5, source: "booking" },
  { propertyId: 163503, textKey: "reviews.r47", author: "Simon G.",      date: "2021-07-14", rating: 5, source: "airbnb" },
  { propertyId: 163503, textKey: "reviews.r48", author: "Rute A.",       date: "2023-10-08", rating: 4, source: "booking" },
  { propertyId: 163503, textKey: "reviews.r49", author: "Erik J.",       date: "2020-04-20", rating: 5, source: "airbnb" },
  { propertyId: 163503, textKey: "reviews.r50", author: "Daniela C.",    date: "2019-09-30", rating: 5, source: "booking" },

  // Ninho Vistosa
  { propertyId: 163538, textKey: "reviews.r51", author: "Robert T.",     date: "2022-06-22", rating: 5, source: "airbnb" },
  { propertyId: 163538, textKey: "reviews.r52", author: "Sónia L.",      date: "2025-02-28", rating: 5, source: "booking" },
  { propertyId: 163538, textKey: "reviews.r53", author: "Florian M.",    date: "2020-09-16", rating: 5, source: "airbnb" },
  { propertyId: 163538, textKey: "reviews.r54", author: "Helena S.",     date: "2023-12-11", rating: 4, source: "booking" },
  { propertyId: 163538, textKey: "reviews.r55", author: "Diogo R.",      date: "2019-05-28", rating: 5, source: "airbnb" },

  // Vistosa Q1
  { propertyId: 163539, textKey: "reviews.r56", author: "Lena W.",       date: "2021-12-03", rating: 5, source: "booking" },
  { propertyId: 163539, textKey: "reviews.r57", author: "Gonçalo P.",    date: "2024-06-10", rating: 5, source: "airbnb" },
  { propertyId: 163539, textKey: "reviews.r58", author: "Alice B.",      date: "2022-03-01", rating: 5, source: "booking" },
  { propertyId: 163539, textKey: "reviews.r59", author: "Marco F.",      date: "2019-11-12", rating: 4, source: "airbnb" },
  { propertyId: 163539, textKey: "reviews.r60", author: "Sandra K.",     date: "2025-08-05", rating: 5, source: "booking" },

  // Vistosa Q2
  { propertyId: 163540, textKey: "reviews.r61", author: "Paulo M.",      date: "2023-06-27", rating: 5, source: "airbnb" },
  { propertyId: 163540, textKey: "reviews.r62", author: "Kirsten H.",    date: "2020-11-03", rating: 4, source: "booking" },
  { propertyId: 163540, textKey: "reviews.r63", author: "Bruno A.",      date: "2022-09-20", rating: 5, source: "airbnb" },
  { propertyId: 163540, textKey: "reviews.r64", author: "Natalia S.",    date: "2026-01-09", rating: 5, source: "booking" },
  { propertyId: 163540, textKey: "reviews.r65", author: "Frederico L.",  date: "2021-04-24", rating: 5, source: "airbnb" },

  // Vistosa Q3
  { propertyId: 163541, textKey: "reviews.r66", author: "Chloe R.",      date: "2019-08-07", rating: 5, source: "booking" },
  { propertyId: 163541, textKey: "reviews.r67", author: "Afonso T.",     date: "2022-11-12", rating: 5, source: "airbnb" },
  { propertyId: 163541, textKey: "reviews.r68", author: "Jenny L.",      date: "2025-04-25", rating: 4, source: "booking" },
  { propertyId: 163541, textKey: "reviews.r69", author: "Victor B.",     date: "2020-07-08", rating: 5, source: "airbnb" },
  { propertyId: 163541, textKey: "reviews.r70", author: "Isabel F.",     date: "2023-02-15", rating: 5, source: "booking" },

  // Ninho Studio 181-A
  { propertyId: 2510573, textKey: "reviews.r71", author: "George P.",    date: "2022-08-19", rating: 5, source: "airbnb" },
  { propertyId: 2510573, textKey: "reviews.r72", author: "Mariana C.",   date: "2025-10-24", rating: 5, source: "booking" },
  { propertyId: 2510573, textKey: "reviews.r73", author: "Klaus M.",     date: "2021-03-13", rating: 5, source: "airbnb" },
  { propertyId: 2510573, textKey: "reviews.r74", author: "Carolina S.",  date: "2019-06-07", rating: 4, source: "booking" },
  { propertyId: 2510573, textKey: "reviews.r75", author: "Ricardo A.",   date: "2023-09-23", rating: 5, source: "airbnb" },

  // Ninho Studio 181-B
  { propertyId: 2584608, textKey: "reviews.r76", author: "Yolanda M.",   date: "2020-03-23", rating: 5, source: "booking" },
  { propertyId: 2584608, textKey: "reviews.r77", author: "Tomás F.",     date: "2023-07-29", rating: 5, source: "airbnb" },
  { propertyId: 2584608, textKey: "reviews.r78", author: "Nina K.",      date: "2026-02-17", rating: 5, source: "booking" },
  { propertyId: 2584608, textKey: "reviews.r79", author: "Álvaro B.",    date: "2021-10-13", rating: 4, source: "airbnb" },
  { propertyId: 2584608, textKey: "reviews.r80", author: "Joana P.",     date: "2025-05-19", rating: 5, source: "booking" },

  // Ninho Studio 230-B
  { propertyId: 2510568, textKey: "reviews.r81", author: "Marc D.",      date: "2022-04-26", rating: 5, source: "airbnb" },
  { propertyId: 2510568, textKey: "reviews.r82", author: "Vanessa R.",   date: "2019-10-01", rating: 5, source: "booking" },
  { propertyId: 2510568, textKey: "reviews.r83", author: "Guilherme S.", date: "2024-08-16", rating: 5, source: "airbnb" },
  { propertyId: 2510568, textKey: "reviews.r84", author: "Fiona T.",     date: "2021-06-07", rating: 4, source: "booking" },
  { propertyId: 2510568, textKey: "reviews.r85", author: "Eduardo M.",   date: "2023-12-21", rating: 5, source: "airbnb" },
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
