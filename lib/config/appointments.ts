export const BUSINESS_CONFIGS = {
  salon: {
    label: "Hair Salon",
    icon: "💇",
    name: "Glow & Go Salon",
    services: ["Haircut & Style", "Color", "Balayage", "Blowout", "Keratin Treatment"],
    providers: ["Jamie", "Alex", "Morgan"],
  },
  chiro: {
    label: "Chiro / PT",
    icon: "🦴",
    name: "Peak Spine & Wellness",
    services: ["New Patient Exam", "Adjustment", "Sports Rehab", "Deep Tissue Massage"],
    providers: ["Dr. Patel", "Dr. Chen"],
  },
  trainer: {
    label: "Personal Trainer",
    icon: "💪",
    name: "Iron & Motion Fitness",
    services: ["1-on-1 Training Session", "Nutrition Consult", "Fitness Assessment", "Group Class"],
    providers: ["Marcus", "Jenna"],
  },
  contractor: {
    label: "Home Service",
    icon: "🔧",
    name: "Reliable Home Services",
    services: ["HVAC Inspection", "Plumbing Repair", "Electrical Walkthrough", "Free Estimate"],
    providers: ["Mike", "Dave"],
  },
};

export type AppointmentBizKey = keyof typeof BUSINESS_CONFIGS;

export const SEND_TIMES = [
  { key: "confirmation", label: "Confirmation", timing: "Sent immediately", icon: "✅" },
  { key: "reminder", label: "Reminder", timing: "Sent 24 hrs before", icon: "🔔" },
  { key: "follow_up", label: "Follow-Up", timing: "Sent 2 hrs after", icon: "⭐" },
];
