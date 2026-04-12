export const BUSINESS_TYPES = [
  { key: "restaurant", label: "Restaurant", icon: "\uD83C\uDF7D\uFE0F" },
  { key: "retail", label: "Retail Shop", icon: "\uD83D\uDC57" },
  { key: "salon", label: "Salon / Spa", icon: "\uD83D\uDC87" },
  { key: "contractor", label: "Contractor", icon: "\uD83D\uDD27" },
];

export const STATUS_STYLES: Record<string, string> = {
  ok: "bg-green-50 border-l-4 border-l-green-400",
  low: "bg-yellow-50 border-l-4 border-l-yellow-400",
  out: "bg-red-50 border-l-4 border-l-red-400",
};

export const STATUS_BADGE: Record<string, string> = {
  ok: "bg-green-100 text-green-700",
  low: "bg-yellow-100 text-yellow-700",
  out: "bg-red-100 text-red-700",
};

export const INVENTORY_CHIPS = [
  "What do I need to order?",
  "Check my stock status",
  "Generate a purchase order",
  "What to prioritize before the weekend rush?",
];
