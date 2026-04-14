export interface Demo {
  id: string;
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
    title: "Senior Living Intake",
    subtitle: "Resident onboarding automation",
    description:
      "Upload a prospect’s intake form. AI checks eligibility, generates a PDF packet, and updates the CRM — zero manual entry.",
    icon: "🏠",
    href: "/demo/senior-living",
    tags: ["Healthcare", "Document AI", "CRM"],
  },
  {
    id: "tax-filing",
    title: "W-2 Tax Filing",
    subtitle: "AI-powered return preparation",
    description:
      "Upload a W-2 and brokerage statement. AI extracts all fields, populates Form 1040, and generates required schedules.",
    icon: "📄",
    href: "/demo/tax-filing",
    tags: ["Accounting", "Document AI", "PDF"],
  },
  {
    id: "bookkeeping",
    title: "Smart Bookkeeping",
    subtitle: "Automated expense categorization",
    description:
      "Upload receipts, bank statements, or invoices. AI extracts transactions, categorizes expenses, and flags anomalies.",
    icon: "📊",
    href: "/demo/bookkeeping",
    tags: ["Finance", "Document AI", "Restaurants"],
  },
  {
    id: "inventory",
    title: "Inventory Assistant",
    subtitle: "Natural language stock management",
    description:
      "Tell the AI what sold or arrived in plain English. It updates your inventory table and generates a ready-to-send purchase order.",
    icon: "📦",
    href: "/demo/inventory",
    tags: ["Retail", "Chat AI", "Operations"],
  },
  {
    id: "appointments",
    title: "Appointment Automation",
    subtitle: "Confirmations, reminders & follow-ups",
    description:
      "Book an appointment and watch AI instantly write a confirmation, 24-hour reminder, and post-visit follow-up message.",
    icon: "📅",
    href: "/demo/appointments",
    tags: ["Salons", "Clinics", "Contractors"],
  },
  {
    id: "reviews",
    title: "Review Response Generator",
    subtitle: "Respond to every review in seconds",
    description:
      "Paste a Google review and choose your tone. AI writes a personalized, on-brand owner response ready to post.",
    icon: "⭐",
    href: "/demo/reviews",
    tags: ["Restaurants", "Reputation", "Marketing"],
  },
  {
    id: "chat-widget",
    title: "24/7 Support Chat",
    subtitle: "AI chat widget for any business",
    description:
      "See a live chat widget on a mock business website. AI answers customer questions instantly using your business info.",
    icon: "💬",
    href: "/demo/chat-widget",
    tags: ["Retail", "Restaurants", "Gyms"],
  },
  {
    id: "patient-faq",
    title: "Patient FAQ Chatbot",
    subtitle: "HIPAA-safe healthcare assistant",
    description:
      "A chat widget for medical practices that answers patient FAQ — hours, insurance, appointments — while blocking all PHI.",
    icon: "🏥",
    href: "/demo/patient-faq",
    tags: ["Healthcare", "HIPAA", "Chat AI"],
  },
  {
    id: "email-cleanup",
    title: "Email Inbox Cleanup",
    subtitle: "AI-powered email triage",
    description:
      "Feed AI a messy inbox. It categorizes every email by priority, flags spam, and drafts replies for urgent items — in seconds.",
    icon: "📧",
    href: "/demo/email-cleanup",
    tags: ["Productivity", "Email AI", "Automation"],
  },
];

export const ALL_TAGS = [...new Set(demos.flatMap((d) => d.tags))].sort();
