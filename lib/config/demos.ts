export interface Demo {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  href: string;
  tags: string[];
}

export const demos: Demo[] = [
  {
    id: "senior-living",
    label: "Demo 1",
    title: "Senior Living Intake",
    subtitle: "Resident onboarding automation",
    description:
      "Upload a prospect\u2019s intake form. AI checks eligibility, generates a PDF packet, and updates the CRM \u2014 zero manual entry.",
    icon: "\uD83C\uDFE0",
    href: "/demo/senior-living",
    tags: ["Healthcare", "Document AI", "CRM"],
  },
  {
    id: "tax-filing",
    label: "Demo 2",
    title: "W-2 Tax Filing",
    subtitle: "AI-powered return preparation",
    description:
      "Upload a W-2 and brokerage statement. AI extracts all fields, populates Form 1040, and generates required schedules.",
    icon: "\uD83D\uDCC4",
    href: "/demo/tax-filing",
    tags: ["Accounting", "Document AI", "PDF"],
  },
  {
    id: "bookkeeping",
    label: "Demo 3",
    title: "Smart Bookkeeping",
    subtitle: "Automated expense categorization",
    description:
      "Upload receipts, bank statements, or invoices. AI extracts transactions, categorizes expenses, and flags anomalies.",
    icon: "\uD83D\uDCCA",
    href: "/demo/bookkeeping",
    tags: ["Finance", "Document AI", "Restaurants"],
  },
  {
    id: "inventory",
    label: "Demo 4",
    title: "Inventory Assistant",
    subtitle: "Natural language stock management",
    description:
      "Tell the AI what sold or arrived in plain English. It updates your inventory table and generates a ready-to-send purchase order.",
    icon: "\uD83D\uDCE6",
    href: "/demo/inventory",
    tags: ["Retail", "Chat AI", "Operations"],
  },
  {
    id: "appointments",
    label: "Demo 5",
    title: "Appointment Automation",
    subtitle: "Confirmations, reminders & follow-ups",
    description:
      "Book an appointment and watch AI instantly write a confirmation, 24-hour reminder, and post-visit follow-up message.",
    icon: "\uD83D\uDCC5",
    href: "/demo/appointments",
    tags: ["Salons", "Clinics", "Contractors"],
  },
  {
    id: "reviews",
    label: "Demo 6",
    title: "Review Response Generator",
    subtitle: "Respond to every review in seconds",
    description:
      "Paste a Google review and choose your tone. AI writes a personalized, on-brand owner response ready to post.",
    icon: "\u2B50",
    href: "/demo/reviews",
    tags: ["Restaurants", "Reputation", "Marketing"],
  },
  {
    id: "chat-widget",
    label: "Demo 7",
    title: "24/7 Support Chat",
    subtitle: "AI chat widget for any business",
    description:
      "See a live chat widget on a mock business website. AI answers customer questions instantly using your business info.",
    icon: "\uD83D\uDCAC",
    href: "/demo/chat-widget",
    tags: ["Retail", "Restaurants", "Gyms"],
  },
  {
    id: "patient-faq",
    label: "Demo 8",
    title: "Patient FAQ Chatbot",
    subtitle: "HIPAA-safe healthcare assistant",
    description:
      "A chat widget for medical practices that answers patient FAQ \u2014 hours, insurance, appointments \u2014 while blocking all PHI.",
    icon: "\uD83C\uDFE5",
    href: "/demo/patient-faq",
    tags: ["Healthcare", "HIPAA", "Chat AI"],
  },
];

export const ALL_TAGS = [...new Set(demos.flatMap((d) => d.tags))].sort();
