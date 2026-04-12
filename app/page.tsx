import Link from "next/link";

const demos = [
  {
    id: "senior-living",
    label: "Demo 1",
    title: "Senior Living Intake",
    subtitle: "Resident onboarding automation",
    description:
      "Upload a prospect's intake form. AI checks eligibility, generates a PDF packet, and updates the CRM — zero manual entry.",
    icon: "🏠",
    color: "indigo",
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
    icon: "📄",
    color: "violet",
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
    icon: "📊",
    color: "emerald",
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
    icon: "📦",
    color: "amber",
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
    icon: "📅",
    color: "sky",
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
    icon: "⭐",
    color: "rose",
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
    icon: "💬",
    color: "teal",
    href: "/demo/chat-widget",
    tags: ["Retail", "Restaurants", "Gyms"],
  },
  {
    id: "patient-faq",
    label: "Demo 8",
    title: "Patient FAQ Chatbot",
    subtitle: "HIPAA-safe healthcare assistant",
    description:
      "A chat widget for medical practices that answers patient FAQ — hours, insurance, appointments — while blocking all PHI.",
    icon: "🏥",
    color: "purple",
    href: "/demo/patient-faq",
    tags: ["Healthcare", "HIPAA", "Chat AI"],
  },
];

const colorMap: Record<
  string,
  { badge: string; border: string; btn: string; dot: string; tag: string }
> = {
  indigo: {
    badge: "bg-indigo-100 text-indigo-700",
    border: "border-indigo-200 hover:border-indigo-400",
    btn: "bg-indigo-600 hover:bg-indigo-700",
    dot: "bg-indigo-500",
    tag: "bg-indigo-50 text-indigo-600",
  },
  violet: {
    badge: "bg-violet-100 text-violet-700",
    border: "border-violet-200 hover:border-violet-400",
    btn: "bg-violet-600 hover:bg-violet-700",
    dot: "bg-violet-500",
    tag: "bg-violet-50 text-violet-600",
  },
  emerald: {
    badge: "bg-emerald-100 text-emerald-700",
    border: "border-emerald-200 hover:border-emerald-400",
    btn: "bg-emerald-600 hover:bg-emerald-700",
    dot: "bg-emerald-500",
    tag: "bg-emerald-50 text-emerald-600",
  },
  amber: {
    badge: "bg-amber-100 text-amber-700",
    border: "border-amber-200 hover:border-amber-400",
    btn: "bg-amber-500 hover:bg-amber-600",
    dot: "bg-amber-500",
    tag: "bg-amber-50 text-amber-600",
  },
  sky: {
    badge: "bg-sky-100 text-sky-700",
    border: "border-sky-200 hover:border-sky-400",
    btn: "bg-sky-600 hover:bg-sky-700",
    dot: "bg-sky-500",
    tag: "bg-sky-50 text-sky-600",
  },
  rose: {
    badge: "bg-rose-100 text-rose-700",
    border: "border-rose-200 hover:border-rose-400",
    btn: "bg-rose-600 hover:bg-rose-700",
    dot: "bg-rose-500",
    tag: "bg-rose-50 text-rose-600",
  },
  teal: {
    badge: "bg-teal-100 text-teal-700",
    border: "border-teal-200 hover:border-teal-400",
    btn: "bg-teal-600 hover:bg-teal-700",
    dot: "bg-teal-500",
    tag: "bg-teal-50 text-teal-600",
  },
  purple: {
    badge: "bg-purple-100 text-purple-700",
    border: "border-purple-200 hover:border-purple-400",
    btn: "bg-purple-600 hover:bg-purple-700",
    dot: "bg-purple-500",
    tag: "bg-purple-50 text-purple-600",
  },
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">AI Business Automation</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Eight live demos showing how AI eliminates manual work across industries — from
          restaurants and salons to medical practices and accounting firms.
        </p>
      </div>

      {/* Demo cards — 2-col on md+, 1-col on mobile */}
      <div className="grid md:grid-cols-2 gap-5">
        {demos.map((demo) => {
          const c = colorMap[demo.color];
          return (
            <div
              key={demo.id}
              className={`bg-white rounded-2xl border-2 ${c.border} p-6 flex flex-col transition-all duration-200 shadow-sm hover:shadow-md`}
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{demo.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
                      {demo.label}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900">{demo.title}</h2>
                  <p className="text-xs text-gray-500">{demo.subtitle}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{demo.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {demo.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.tag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-auto">
                <Link
                  href={demo.href}
                  className={`w-full block text-center ${c.btn} text-white font-semibold py-2.5 px-6 rounded-xl transition-colors duration-150 text-sm`}
                >
                  Launch Demo →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-gray-400 mt-10">
        Suave Tech Solutions · suavetech.solutions · All demos use synthetic data only
      </p>
    </div>
  );
}
