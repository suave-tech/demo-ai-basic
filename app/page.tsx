import Link from "next/link";
import { Tag } from "@/components/atoms/Tag";

const demos = [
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

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">AI Business Automation</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Nine live demos showing how AI eliminates manual work across industries &mdash; from
          restaurants and salons to medical practices and accounting firms.
        </p>
      </div>

      {/* Demo cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {demos.map((demo) => (
          <div
            key={demo.id}
            className="bg-white rounded-2xl border-2 border-gray-200 hover:border-brand-300 p-6 flex flex-col transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {/* Header */}
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">{demo.icon}</span>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold text-gray-900">{demo.title}</h2>
                <p className="text-xs text-gray-500">{demo.subtitle}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{demo.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {demo.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-auto">
              <Link
                href={demo.href}
                className="w-full block text-center bg-brand-400 hover:bg-brand-500 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors duration-150 text-sm"
              >
                Launch Demo &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-gray-400 mt-10">
        Suave Tech Solutions &middot; suavetech.solutions &middot; All demos use synthetic data only
      </p>
    </div>
  );
}
