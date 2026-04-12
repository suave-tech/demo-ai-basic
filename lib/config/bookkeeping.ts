export const SAMPLES = [
  {
    key: "receipts" as const,
    label: "Restaurant Receipts",
    icon: "\uD83E\uDDFE",
    desc: "3 supply receipts",
    fileName: "casa-fuego-receipts-march-2026.pdf",
    fileSize: "148 KB",
  },
  {
    key: "bank" as const,
    label: "Bank Statement",
    icon: "\uD83C\uDFE6",
    desc: "20-row export",
    fileName: "chase-business-checking-march-2026.pdf",
    fileSize: "312 KB",
  },
  {
    key: "invoice" as const,
    label: "Contractor Invoice",
    icon: "\uD83D\uDCCB",
    desc: "Labor + materials",
    fileName: "reliable-plumbing-inv-4821.pdf",
    fileSize: "89 KB",
  },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Supplies: "bg-blue-100 text-blue-700",
  Labor: "bg-purple-100 text-purple-700",
  Rent: "bg-orange-100 text-orange-700",
  Utilities: "bg-yellow-100 text-yellow-700",
  Software: "bg-cyan-100 text-cyan-700",
  Marketing: "bg-pink-100 text-pink-700",
  Meals: "bg-lime-100 text-lime-700",
  Travel: "bg-indigo-100 text-indigo-700",
  Other: "bg-gray-100 text-gray-600",
};
