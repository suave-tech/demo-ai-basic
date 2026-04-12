export const REVIEWS = [
  {
    id: "positive",
    stars: 5,
    label: "\u2B50\u2B50\u2B50\u2B50\u2B50 Positive",
    reviewer: "Sarah M.",
    text: "Best tacos in town! The al pastor was perfectly seasoned and the service was incredibly fast. We'll definitely be back every Friday.",
    sentiment: "positive" as const,
  },
  {
    id: "negative",
    stars: 2,
    label: "\u2B50\u2B50 Negative",
    reviewer: "David K.",
    text: "Waited 45 minutes for our food and it came out cold. The server never checked on us. Really disappointed \u2014 we've been coming here for years.",
    sentiment: "negative" as const,
  },
  {
    id: "mixed",
    stars: 3,
    label: "\u2B50\u2B50\u2B50 Mixed",
    reviewer: "Lisa T.",
    text: "Food was fantastic but parking was a nightmare and the wait time wasn't communicated well. The margaritas made up for it though!",
    sentiment: "mixed" as const,
  },
];

export const REVIEW_BUSINESS_TYPES = [
  "Restaurant",
  "Cafe",
  "Bar & Nightlife",
  "Bakery",
  "Food Truck",
];

export const TONES = ["Very Formal", "Professional", "Friendly", "Very Casual"];
