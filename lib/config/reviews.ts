export type ReviewPlatform = "google" | "yelp";

export const PLATFORMS: {
  key: ReviewPlatform;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
}[] = [
  {
    key: "google",
    label: "Google Reviews",
    icon: "G",
    color: "text-blue-700",
    bgColor: "bg-blue-600",
  },
  { key: "yelp", label: "Yelp Reviews", icon: "Y", color: "text-red-700", bgColor: "bg-red-600" },
];

export const REVIEWS: Record<
  ReviewPlatform,
  {
    id: string;
    stars: number;
    label: string;
    reviewer: string;
    text: string;
    sentiment: "positive" | "negative" | "mixed";
    date: string;
  }[]
> = {
  google: [
    {
      id: "g-positive",
      stars: 5,
      label: "\u2B50\u2B50\u2B50\u2B50\u2B50 Positive",
      reviewer: "Sarah M.",
      text: "Best tacos in town! The al pastor was perfectly seasoned and the service was incredibly fast. We'll definitely be back every Friday.",
      sentiment: "positive",
      date: "2 days ago",
    },
    {
      id: "g-negative",
      stars: 2,
      label: "\u2B50\u2B50 Negative",
      reviewer: "David K.",
      text: "Waited 45 minutes for our food and it came out cold. The server never checked on us. Really disappointed \u2014 we've been coming here for years.",
      sentiment: "negative",
      date: "1 week ago",
    },
    {
      id: "g-mixed",
      stars: 3,
      label: "\u2B50\u2B50\u2B50 Mixed",
      reviewer: "Lisa T.",
      text: "Food was fantastic but parking was a nightmare and the wait time wasn't communicated well. The margaritas made up for it though!",
      sentiment: "mixed",
      date: "3 days ago",
    },
  ],
  yelp: [
    {
      id: "y-positive",
      stars: 5,
      label: "\u2B50\u2B50\u2B50\u2B50\u2B50 Positive",
      reviewer: "Mike R.",
      text: "Hands down the best brunch spot in the city. The chilaquiles were life-changing and the horchata latte is a must-try. Already planning my next visit!",
      sentiment: "positive",
      date: "1 day ago",
    },
    {
      id: "y-negative",
      stars: 1,
      label: "\u2B50 Negative",
      reviewer: "Jessica W.",
      text: "Terrible experience. Got seated outside in 90 degree heat even though indoor tables were empty. Manager was dismissive when we complained. Never again.",
      sentiment: "negative",
      date: "5 days ago",
    },
    {
      id: "y-mixed",
      stars: 3,
      label: "\u2B50\u2B50\u2B50 Mixed",
      reviewer: "Carlos D.",
      text: "The carne asada burrito was solid and portions are huge, but the guac tasted like it was from a day ago. Service was friendly at least.",
      sentiment: "mixed",
      date: "4 days ago",
    },
  ],
};

export const REVIEW_BUSINESS_TYPES = [
  "Restaurant",
  "Cafe",
  "Bar & Nightlife",
  "Bakery",
  "Food Truck",
];

export const TONES = ["Very Formal", "Professional", "Friendly", "Very Casual"];
