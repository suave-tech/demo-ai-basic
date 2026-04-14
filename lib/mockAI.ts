import {
  CATEGORY_PRIORITY,
  DRAFT_REPLIES,
  type EmailCategory,
  type InboxPreset,
  type MockEmail,
  TRIAGE_RESULTS,
} from "./config/email-cleanup";

// Mock AI responses — replace with real Claude API calls when key is available

export async function delay(ms = 1400) {
  return new Promise((r) => setTimeout(r, ms));
}

// ── Senior Living ─────────────────────────────────────────────────────────────

export interface ProspectData {
  name: string;
  dob: string;
  email: string;
  phone: string;
  careLevel: string;
  monthlyIncome: number;
  moveInTimeline: string;
  emergencyContact: string;
}

export interface EligibilityResult {
  status: "approved" | "rejected" | "waitlisted";
  reason: string;
  incomeCheck: boolean;
  availabilityCheck: boolean;
}

export async function parseIntakeForm(_file: File): Promise<ProspectData> {
  await delay(1600);
  return {
    name: "Margaret Thornton",
    dob: "1942-03-15",
    email: "m.thornton@email.com",
    phone: "(303) 555-0182",
    careLevel: "Assisted Living",
    monthlyIncome: 4200,
    moveInTimeline: "Within 30 days",
    emergencyContact: "James Thornton (son) · (303) 555-0199",
  };
}

export async function runEligibilityCheck(data: ProspectData): Promise<EligibilityResult> {
  await delay(1200);
  const incomeCheck = data.monthlyIncome >= 2500;
  const availabilityCheck = true; // beds available in demo
  const status =
    incomeCheck && availabilityCheck ? "approved" : !incomeCheck ? "rejected" : "waitlisted";
  return {
    status,
    incomeCheck,
    availabilityCheck,
    reason:
      status === "approved"
        ? "Income threshold met · Bed availability confirmed"
        : status === "rejected"
          ? `Monthly income ($${data.monthlyIncome.toLocaleString()}) below $2,500 threshold`
          : "Income threshold met · No beds currently available — added to waitlist",
  };
}

export async function generateIntakePDF(data: ProspectData): Promise<string> {
  await delay(1800);
  return `Intake_${data.name.replace(" ", "_")}_${new Date().toISOString().slice(0, 10)}.pdf`;
}

// ── Tax Filing ────────────────────────────────────────────────────────────────

export interface W2Data {
  employerName: string;
  employerEIN: string;
  wages: number;
  federalWithheld: number;
  socialSecurityWages: number;
  socialSecurityWithheld: number;
  medicareWages: number;
  medicareWithheld: number;
  stateWages: number;
  stateWithheld: number;
  state: string;
}

export interface Form1040 {
  filingStatus: string;
  wages: number;
  standardDeduction: number;
  taxableIncome: number;
  estimatedTax: number;
  totalWithheld: number;
  refundOrOwed: number;
}

export interface BrokerageData {
  totalDividends: number;
  qualifiedDividends: number;
  totalInterest: number;
  stocksSold: boolean;
  totalProceeds: number;
  totalCostBasis: number;
  netGainLoss: number;
  shortTermGainLoss: number;
  longTermGainLoss: number;
}

export interface ScheduleFlags {
  scheduleA: boolean;
  scheduleB: boolean;
  scheduleD: boolean;
  scheduleAData?: { totalItemized: number; standardDeduction: number };
  scheduleBData?: { dividends: number; interest: number };
  scheduleDData?: { shortTerm: number; longTerm: number; net: number };
}

export async function parseW2(_file: File): Promise<W2Data> {
  await delay(1800);
  return {
    employerName: "Meridian Healthcare Group LLC",
    employerEIN: "84-2910374",
    wages: 87500,
    federalWithheld: 14200,
    socialSecurityWages: 87500,
    socialSecurityWithheld: 5425,
    medicareWages: 87500,
    medicareWithheld: 1269,
    stateWages: 87500,
    stateWithheld: 3937,
    state: "CO",
  };
}

export async function populate1040(w2: W2Data, filingStatus = "Single"): Promise<Form1040> {
  await delay(1000);
  const standardDeduction = filingStatus === "Single" ? 14600 : 29200;
  const taxableIncome = Math.max(0, w2.wages - standardDeduction);
  // Simplified 2024 tax brackets (single)
  let estimatedTax = 0;
  if (taxableIncome > 578125) estimatedTax = 174238 + (taxableIncome - 578125) * 0.37;
  else if (taxableIncome > 231250) estimatedTax = 52832 + (taxableIncome - 231250) * 0.35;
  else if (taxableIncome > 100525) estimatedTax = 17400 + (taxableIncome - 100525) * 0.32;
  else if (taxableIncome > 47150) estimatedTax = 5147 + (taxableIncome - 47150) * 0.22;
  else if (taxableIncome > 11600) estimatedTax = 1160 + (taxableIncome - 11600) * 0.12;
  else estimatedTax = taxableIncome * 0.1;

  return {
    filingStatus,
    wages: w2.wages,
    standardDeduction,
    taxableIncome,
    estimatedTax: Math.round(estimatedTax),
    totalWithheld: w2.federalWithheld,
    refundOrOwed: w2.federalWithheld - Math.round(estimatedTax),
  };
}

export async function parseBrokerage(_file: File): Promise<BrokerageData> {
  await delay(1800);
  return {
    totalDividends: 2340.18,
    qualifiedDividends: 1890.44,
    totalInterest: 412.67,
    stocksSold: true,
    totalProceeds: 23450.0,
    totalCostBasis: 19200.0,
    netGainLoss: 4250.0,
    shortTermGainLoss: -320.0,
    longTermGainLoss: 4570.0,
  };
}

export async function determineSchedules(
  _w2: W2Data,
  brokerage: BrokerageData | null,
  deductions: { mortgage: number; donations: number; salt: number; studentLoan: number }
): Promise<ScheduleFlags> {
  await delay(900);
  const totalItemized =
    deductions.mortgage +
    deductions.donations +
    Math.min(deductions.salt, 10000) +
    deductions.studentLoan;
  const standardDeduction = 14600;
  const scheduleA = totalItemized > standardDeduction;
  const scheduleB = brokerage ? brokerage.totalDividends + brokerage.totalInterest > 1500 : false;
  const scheduleD = brokerage ? brokerage.stocksSold : false;

  return {
    scheduleA,
    scheduleB,
    scheduleD,
    scheduleAData: scheduleA ? { totalItemized, standardDeduction } : undefined,
    scheduleBData:
      scheduleB && brokerage
        ? { dividends: brokerage.totalDividends, interest: brokerage.totalInterest }
        : undefined,
    scheduleDData:
      scheduleD && brokerage
        ? {
            shortTerm: brokerage.shortTermGainLoss,
            longTerm: brokerage.longTermGainLoss,
            net: brokerage.netGainLoss,
          }
        : undefined,
  };
}

// ── Bookkeeping ────────────────────────────────────────────────────────────────

export interface Transaction {
  id: string;
  date: string;
  vendor: string;
  amount: number;
  category:
    | "Supplies"
    | "Labor"
    | "Rent"
    | "Utilities"
    | "Software"
    | "Marketing"
    | "Meals"
    | "Travel"
    | "Other";
  notes: string;
  flagged: boolean;
}

export interface BookkeepingResult {
  transactions: Transaction[];
  summary: string;
}

const BOOKKEEPING_DATA: Record<string, BookkeepingResult> = {
  receipts: {
    transactions: [
      {
        id: "1",
        date: "2024-03-15",
        vendor: "Sysco Foods",
        amount: 847.32,
        category: "Supplies",
        notes: "Weekly produce and protein order",
        flagged: false,
      },
      {
        id: "2",
        date: "2024-03-15",
        vendor: "Unknown Vendor",
        amount: 1240.0,
        category: "Other",
        notes: "Missing vendor name on receipt",
        flagged: true,
      },
      {
        id: "3",
        date: "2024-03-12",
        vendor: "Restaurant Depot",
        amount: 412.8,
        category: "Supplies",
        notes: "Paper goods and cleaning supplies",
        flagged: false,
      },
      {
        id: "4",
        date: "2024-03-10",
        vendor: "Sysco Foods",
        amount: 847.32,
        category: "Supplies",
        notes: "Possible duplicate of 3/15 order",
        flagged: true,
      },
      {
        id: "5",
        date: "2024-03-08",
        vendor: "City Linen Service",
        amount: 185.0,
        category: "Other",
        notes: "Weekly linen rental",
        flagged: false,
      },
    ],
    summary:
      "Analysis shows $3,532.44 in total expenses across 5 transactions. Supplies account for 60% of spend. Two items flagged: a $1,240 charge with no vendor name, and a possible duplicate Sysco order — both should be confirmed before closing the period.",
  },
  bank: {
    transactions: [
      {
        id: "1",
        date: "2024-03-14",
        vendor: "City Power Co.",
        amount: 312.5,
        category: "Utilities",
        notes: "Monthly electricity bill",
        flagged: false,
      },
      {
        id: "2",
        date: "2024-03-13",
        vendor: "Marcus Cleaning",
        amount: 450.0,
        category: "Labor",
        notes: "Weekly cleaning service",
        flagged: false,
      },
      {
        id: "3",
        date: "2024-03-12",
        vendor: "Metro Rentals LLC",
        amount: 3200.0,
        category: "Rent",
        notes: "Monthly rent payment",
        flagged: false,
      },
      {
        id: "4",
        date: "2024-03-11",
        vendor: "QuickBooks Online",
        amount: 45.0,
        category: "Software",
        notes: "Monthly subscription",
        flagged: false,
      },
      {
        id: "5",
        date: "2024-03-10",
        vendor: "Google Ads",
        amount: 250.0,
        category: "Marketing",
        notes: "Digital advertising campaign",
        flagged: false,
      },
      {
        id: "6",
        date: "2024-03-09",
        vendor: "Corporate Travel Co.",
        amount: 680.0,
        category: "Travel",
        notes: "Conference trip – Boston",
        flagged: false,
      },
      {
        id: "7",
        date: "2024-03-08",
        vendor: "Team Catering",
        amount: 124.5,
        category: "Meals",
        notes: "Monthly staff lunch",
        flagged: false,
      },
      {
        id: "8",
        date: "2024-03-07",
        vendor: "Unknown ACH",
        amount: 1500.0,
        category: "Other",
        notes: "No memo — requires investigation",
        flagged: true,
      },
    ],
    summary:
      "Bank statement shows $6,562 in outflows across 8 transactions. Fixed costs (rent + utilities) account for 54% of total spend — within normal range. One flagged ACH transfer for $1,500 with no memo requires follow-up. All other transactions are categorized and appear legitimate.",
  },
  invoice: {
    transactions: [
      {
        id: "1",
        date: "2024-03-16",
        vendor: "Johnson Electric Co.",
        amount: 2400.0,
        category: "Labor",
        notes: "40 hrs electrical installation @ $60/hr",
        flagged: false,
      },
      {
        id: "2",
        date: "2024-03-16",
        vendor: "Home Depot Pro",
        amount: 876.44,
        category: "Supplies",
        notes: "Wiring, conduit, panel hardware",
        flagged: false,
      },
      {
        id: "3",
        date: "2024-03-16",
        vendor: "Drywall Subcontractor",
        amount: 1100.0,
        category: "Labor",
        notes: "Patch and finish after electrical",
        flagged: false,
      },
      {
        id: "4",
        date: "2024-03-15",
        vendor: "Atlas Equipment Rental",
        amount: 320.0,
        category: "Other",
        notes: "Scissor lift — 2 day rental",
        flagged: false,
      },
      {
        id: "5",
        date: "2024-03-14",
        vendor: "Unknown Supplier",
        amount: 1800.0,
        category: "Supplies",
        notes: "Missing invoice — amount exceeds $1,000",
        flagged: true,
      },
    ],
    summary:
      "Project invoice totals $6,496.44. Labor accounts for 54% of costs and materials 42%, which is typical for this type of renovation. One flagged item: a $1,800 supply charge with no matching invoice — reconcile this before billing the client for accurate job costing.",
  },
};

export async function processBookkeeping(
  sample: "receipts" | "bank" | "invoice"
): Promise<BookkeepingResult> {
  await delay(2200);
  return BOOKKEEPING_DATA[sample];
}

// ── Inventory ─────────────────────────────────────────────────────────────────

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  current: number;
  par: number;
  supplier: string;
}

export function inventoryStatus(item: InventoryItem): "ok" | "low" | "out" {
  if (item.current === 0) return "out";
  if (item.current < item.par) return "low";
  return "ok";
}

export const INVENTORY_PRESETS: Record<string, { businessName: string; items: InventoryItem[] }> = {
  restaurant: {
    businessName: "Casa Verde Kitchen",
    items: [
      { id: "1", name: "Chicken Breast", unit: "lbs", current: 8, par: 40, supplier: "Sysco" },
      {
        id: "2",
        name: "Olive Oil",
        unit: "bottles",
        current: 2,
        par: 10,
        supplier: "Restaurant Depot",
      },
      { id: "3", name: "Pasta", unit: "lbs", current: 50, par: 30, supplier: "Sysco" },
      { id: "4", name: "Napkins", unit: "packs", current: 3, par: 20, supplier: "Amazon Business" },
      {
        id: "5",
        name: "House Wine",
        unit: "bottles",
        current: 0,
        par: 24,
        supplier: "Local Distributor",
      },
      {
        id: "6",
        name: "Coffee Beans",
        unit: "lbs",
        current: 12,
        par: 10,
        supplier: "Local Roaster",
      },
    ],
  },
  retail: {
    businessName: "Harbor & Hues Boutique",
    items: [
      {
        id: "1",
        name: "Blue Hoodie (M)",
        unit: "units",
        current: 3,
        par: 15,
        supplier: "Brand Direct",
      },
      {
        id: "2",
        name: "Denim Jeans (28)",
        unit: "units",
        current: 0,
        par: 10,
        supplier: "Wholesale Co.",
      },
      {
        id: "3",
        name: "Canvas Tote",
        unit: "units",
        current: 45,
        par: 20,
        supplier: "Promo Supplier",
      },
      {
        id: "4",
        name: "Gift Boxes",
        unit: "units",
        current: 8,
        par: 30,
        supplier: "Packaging Plus",
      },
      {
        id: "5",
        name: "Floral Blouse (S)",
        unit: "units",
        current: 2,
        par: 12,
        supplier: "Brand Direct",
      },
    ],
  },
  salon: {
    businessName: "Glow & Go Salon",
    items: [
      {
        id: "1",
        name: "Keratin Treatment",
        unit: "bottles",
        current: 1,
        par: 8,
        supplier: "Beauty Supply Co.",
      },
      {
        id: "2",
        name: "Shampoo (Liter)",
        unit: "liters",
        current: 4,
        par: 12,
        supplier: "Salon Depot",
      },
      { id: "3", name: "Foil Sheets", unit: "packs", current: 0, par: 5, supplier: "Salon Depot" },
      {
        id: "4",
        name: "Disposable Gloves",
        unit: "boxes",
        current: 6,
        par: 10,
        supplier: "Medical Supply",
      },
      {
        id: "5",
        name: "Hair Color (Blonde)",
        unit: "tubes",
        current: 15,
        par: 10,
        supplier: "L'Oréal Pro",
      },
    ],
  },
  contractor: {
    businessName: "Reliable Home Services",
    items: [
      {
        id: "1",
        name: 'PVC Pipe (1/2")',
        unit: "ft",
        current: 120,
        par: 200,
        supplier: "Home Depot",
      },
      {
        id: "2",
        name: "Electrical Wire (12 AWG)",
        unit: "ft",
        current: 0,
        par: 300,
        supplier: "Graybar Electric",
      },
      {
        id: "3",
        name: "Circuit Breakers",
        unit: "units",
        current: 8,
        par: 20,
        supplier: "Graybar Electric",
      },
      {
        id: "4",
        name: "Drywall Sheets",
        unit: "sheets",
        current: 25,
        par: 15,
        supplier: "Home Depot",
      },
      {
        id: "5",
        name: "HVAC Filters",
        unit: "units",
        current: 3,
        par: 20,
        supplier: "Ferguson HVAC",
      },
    ],
  },
};

export interface InventoryAIResponse {
  text: string;
  purchaseOrder?: { supplier: string; items: { name: string; qty: number; unit: string }[] }[];
}

export async function getInventoryResponse(
  items: InventoryItem[],
  userMessage: string
): Promise<InventoryAIResponse> {
  await delay(1400);

  const low = items.filter((i) => inventoryStatus(i) === "low");
  const out = items.filter((i) => inventoryStatus(i) === "out");
  const lowerMsg = userMessage.toLowerCase();

  const bySupplier: Record<string, { name: string; qty: number; unit: string }[]> = {};
  for (const item of [...out, ...low]) {
    const qty = item.par * 2 - item.current;
    if (!bySupplier[item.supplier]) bySupplier[item.supplier] = [];
    bySupplier[item.supplier].push({ name: item.name, qty, unit: item.unit });
  }
  const purchaseOrder = Object.entries(bySupplier).map(([supplier, orderItems]) => ({
    supplier,
    items: orderItems,
  }));

  if (
    lowerMsg.includes("order") ||
    lowerMsg.includes("purchase") ||
    lowerMsg.includes("buy") ||
    lowerMsg.includes("reorder")
  ) {
    return {
      text: `Here's your purchase order covering all ${out.length + low.length} items that need restocking. I've ordered enough to reach 2× par level for each item, giving you a comfortable buffer.${out.length > 0 ? ` 🚨 Priority: ${out.map((i) => i.name).join(", ")} ${out.length === 1 ? "is" : "are"} completely out of stock and should be ordered immediately.` : ""}`,
      purchaseOrder,
    };
  }

  if (
    lowerMsg.includes("status") ||
    lowerMsg.includes("low") ||
    lowerMsg.includes("check") ||
    lowerMsg.includes("what")
  ) {
    return {
      text: `Current status: **${out.length} out of stock**, **${low.length} running low**. ${out.length > 0 ? `Out of stock: ${out.map((i) => i.name).join(", ")}. ` : ""}${low.length > 0 ? `Below par: ${low.map((i) => i.name).join(", ")}.` : ""} ${out.length + low.length > 0 ? "Would you like me to generate a purchase order?" : "Your inventory looks healthy!"}`,
    };
  }

  if (
    lowerMsg.includes("weekend") ||
    lowerMsg.includes("rush") ||
    lowerMsg.includes("before") ||
    lowerMsg.includes("busy")
  ) {
    const critical = [...out, ...low];
    return {
      text: `Before your rush, prioritize ordering: ${critical
        .slice(0, 3)
        .map((i) => i.name)
        .join(
          ", "
        )}${critical.length > 3 ? ` + ${critical.length - 3} more` : ""}. ${out.length > 0 ? `${out.map((i) => i.name).join(" and ")} ${out.length === 1 ? "is" : "are"} completely out — critical for a busy period.` : ""} Want me to generate the full purchase order?`,
      purchaseOrder,
    };
  }

  return {
    text: `Got it — I've noted the update. You currently have ${out.length} item${out.length !== 1 ? "s" : ""} out of stock and ${low.length} running below par.${out.length + low.length > 0 ? ` I'd recommend placing a reorder for: ${[...out, ...low].map((i) => i.name).join(", ")}. Type "generate purchase order" and I'll prepare a supplier-grouped PO.` : " Inventory looks solid — no action needed right now."}`,
  };
}

// ── Appointments ──────────────────────────────────────────────────────────────

export interface BookingDetails {
  businessName: string;
  businessType: string;
  clientName: string;
  service: string;
  date: string;
  time: string;
  provider: string;
  notes: string;
}

export interface AppointmentMessages {
  confirmation: string;
  reminder: string;
  follow_up: string;
}

export async function generateAppointmentMessages(
  booking: BookingDetails
): Promise<AppointmentMessages> {
  await delay(1800);

  const { clientName, service, date, time, provider, businessName, businessType } = booking;
  const formattedDate = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "your scheduled date";

  const typeKey =
    businessType.toLowerCase().includes("salon") || businessType.toLowerCase().includes("spa")
      ? "salon"
      : businessType.toLowerCase().includes("chiro") ||
          businessType.toLowerCase().includes("medical")
        ? "chiro"
        : businessType.toLowerCase().includes("trainer") ||
            businessType.toLowerCase().includes("fitness")
          ? "trainer"
          : "contractor";

  const templates: Record<string, AppointmentMessages> = {
    salon: {
      confirmation: `Hi ${clientName}! You're all set at ${businessName} — ${service} with ${provider} on ${formattedDate} at ${time}. We're at 143 Main St — can't wait to see you! 💇‍♀️`,
      reminder: `Hey ${clientName}! Just a reminder: your ${service} with ${provider} is tomorrow at ${time} at ${businessName}. Come with clean, dry hair for best results. Need to reschedule? Just reply here!`,
      follow_up: `Hi ${clientName}, thanks so much for coming in today! We hope you're loving your new look ✨ If you have a moment, a Google review means the world to us: [REVIEW LINK]. See you next time!`,
    },
    chiro: {
      confirmation: `Hello ${clientName}, your appointment at ${businessName} is confirmed. You're scheduled for a ${service} with ${provider} on ${formattedDate} at ${time}. Please arrive 10 minutes early to complete any paperwork.`,
      reminder: `Hello ${clientName}, this is a reminder that your ${service} with ${provider} at ${businessName} is tomorrow at ${time}. Please bring any relevant imaging or records. See you then!`,
      follow_up: `Hello ${clientName}, thank you for visiting ${businessName} today. We hope your ${service} was helpful. If you have questions about your care plan, don't hesitate to reach out. A quick Google review helps us help more patients: [REVIEW LINK].`,
    },
    trainer: {
      confirmation: `You're locked in, ${clientName}! Your ${service} with ${provider} is set for ${formattedDate} at ${time} at ${businessName}. Come ready to work hard — see you there! 💪`,
      reminder: `Reminder, ${clientName} — your session with ${provider} is tomorrow at ${time}! Stay hydrated, get some rest tonight, and wear comfortable workout gear. Let's get it! 🏋️`,
      follow_up: `Great work today, ${clientName}! You crushed it. Remember to stretch and stay hydrated. Ready to book your next session? Reply here or visit our site. And if you're happy with your progress — a quick review would mean a lot: [REVIEW LINK] 🏆`,
    },
    contractor: {
      confirmation: `Hi ${clientName}, your appointment with ${businessName} is confirmed. ${provider} will be there for your ${service} on ${formattedDate} at ${time}. We'll send a reminder the day before.`,
      reminder: `Hi ${clientName}, just a reminder that ${provider} from ${businessName} will be at your location tomorrow at ${time} for your ${service}. Please ensure access to the work area. Questions? Reply here.`,
      follow_up: `Hi ${clientName}, thank you for choosing ${businessName} for your ${service}. We hope everything looks great! If you're satisfied with our work, a Google review is hugely appreciated: [REVIEW LINK]. We're here if you need anything.`,
    },
  };

  return templates[typeKey];
}

// ── Review Response ───────────────────────────────────────────────────────────

export async function generateReviewResponse(
  _reviewText: string,
  businessName: string,
  _businessType: string,
  tone: string,
  sentiment: "positive" | "negative" | "mixed"
): Promise<string> {
  await delay(1500);

  const biz = businessName.trim() || "our team";

  const responses: Record<string, Record<string, string>> = {
    positive: {
      "Very Formal": `Thank you for your gracious review. We are delighted to learn that your experience at ${biz} exceeded your expectations. Your kind words serve as a tremendous source of motivation for our entire team, and we look forward to the privilege of welcoming you back. — ${biz}`,
      Professional: `Thank you so much for the wonderful review! We're thrilled to hear you had a great experience at ${biz}. Your feedback means a great deal to our team and we look forward to seeing you again soon! — ${biz}`,
      Friendly: `Wow, thank you so much for the kind words! 😊 You just made our whole team's day at ${biz}. We love hearing feedback like this and can't wait to see you back. You're always welcome here! — ${biz}`,
      "Very Casual": `Aww this literally made our day, thank you!! 🙌 We love hearing this — come back anytime, you're always family at ${biz}! — The Team`,
    },
    negative: {
      "Very Formal": `We sincerely apologize for the experience you described. At ${biz}, we hold ourselves to the highest standards of service, and it is clear we fell short during your visit. We take this feedback seriously and would welcome the opportunity to address your concerns personally. Please contact us directly at your earliest convenience. — ${biz}`,
      Professional: `We're truly sorry to hear about your experience — this is not the standard we hold ourselves to at ${biz}. Your feedback is important and we'd love the chance to make it right. Please reach out to us directly and we'll take care of you on your next visit. — ${biz}`,
      Friendly: `We're really sorry about this — you deserved so much better, and we genuinely mean that! 🙏 This is not the experience we want anyone to have at ${biz}. Please reach out and we'll personally make it right for you. — ${biz}`,
      "Very Casual": `Oof, we are SO sorry about this — that is not okay and we totally get your frustration. Please reach out to us and we will make this right, we promise. You deserve better from ${biz}! — The Team`,
    },
    mixed: {
      "Very Formal": `We are grateful for your candid and balanced feedback. We are pleased that certain aspects of your visit to ${biz} met your expectations; however, we sincerely regret the inconveniences you encountered. Your observations have been noted, and we remain committed to continuous improvement. We hope to earn a perfect experience from you on your next visit. — ${biz}`,
      Professional: `Thank you for this honest feedback! We're so glad you enjoyed parts of your visit — and we hear you on the frustrations. Both are genuinely useful for us at ${biz}. We're working on those areas and hope to deliver a perfect experience next time. — ${biz}`,
      Friendly: `Thanks for keeping it real with us! We're so glad the good stuff landed 😊 and we totally hear you on the things that didn't — super helpful feedback for ${biz}. We're on it, and we hope to blow you away next time! — ${biz}`,
      "Very Casual": `Thanks for being honest! Glad you loved the good stuff, and yeah we're def working on the rest 😅 Come back and give us another shot — we'll make it worth it! — ${biz} Team`,
    },
  };

  return responses[sentiment]?.[tone] ?? responses[sentiment]?.Professional ?? "";
}

// ── Email Cleanup ────────────────────────────────────────────────────────────

export interface TriagedEmail extends MockEmail {
  category: EmailCategory;
  draftReply?: string;
}

export async function triageInbox(
  preset: InboxPreset,
  emails: MockEmail[]
): Promise<TriagedEmail[]> {
  await delay(2200);
  const results = TRIAGE_RESULTS[preset];
  const triaged: TriagedEmail[] = emails.map((email) => ({
    ...email,
    category: results[email.id] ?? "FYI",
    draftReply: DRAFT_REPLIES[email.id],
  }));
  // Sort by category priority
  triaged.sort(
    (a, b) => CATEGORY_PRIORITY.indexOf(a.category) - CATEGORY_PRIORITY.indexOf(b.category)
  );
  return triaged;
}
