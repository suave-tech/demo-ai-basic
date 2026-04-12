export const PRACTICES = {
  gp: {
    name: "Riverside Family Medicine",
    type: "General Practice",
    phone: "(555) 320-8800",
    portal: "portal.riversidefamilymed.com",
    chips: [
      "Are you accepting new patients?",
      "What insurance do you accept?",
      "Can I book same-day?",
      "What should I bring to my first visit?",
    ],
    qa: [
      {
        q: ["new patient", "accepting", "enroll"],
        a: "Yes, we're currently accepting new patients! You can book at riversidefamilymed.com/new-patient or call us at (555) 320-8800.",
      },
      {
        q: [
          "insurance",
          "blue cross",
          "aetna",
          "cigna",
          "united",
          "humana",
          "medicare",
          "medicaid",
        ],
        a: "We accept Blue Cross, Aetna, Cigna, United, Humana, Medicare, and Medicaid. Please bring your insurance card and photo ID to your visit.",
      },
      {
        q: ["same day", "today", "urgent", "sick", "walk in"],
        a: "Same-day sick visits are available most days \u2014 call by 8:30 AM to get on the schedule. Telehealth is also available for established patients.",
      },
      {
        q: ["bring", "first visit", "new patient", "prepare"],
        a: "For your first visit, please bring your insurance card, photo ID, a list of current medications, and arrive 15 minutes early. You can also complete paperwork online beforehand!",
      },
      {
        q: ["hours", "open", "close", "when", "saturday"],
        a: "We're open Monday\u2013Friday 8am\u20135pm and Saturday 9am\u20131pm. For after-hours questions, our nurse line is available at (555) 320-8899.",
      },
      {
        q: ["referral"],
        a: "Referrals are processed within 2\u20133 business days. You can request one by phone or through the patient portal at portal.riversidefamilymed.com.",
      },
      {
        q: ["prescription", "refill", "medication"],
        a: "Prescription refill requests can be submitted through the patient portal or by calling us at least 3 business days in advance. New prescriptions require an appointment.",
      },
      {
        q: ["telehealth", "video", "virtual", "remote"],
        a: "Telehealth is available for established patients \u2014 just call or use the patient portal to schedule a virtual visit.",
      },
    ],
    fallback:
      "That's a great question for one of our providers. Please call us at (555) 320-8800 or message through the patient portal \u2014 they'll give you the right guidance.",
    clinicalRedirect:
      "That's a great question for one of our providers. Please call us at (555) 320-8800 or use the patient portal \u2014 they'll give you the right medical guidance.",
  },
  dental: {
    name: "Bright Smile Dental",
    type: "Dental Office",
    phone: "(555) 440-2100",
    portal: "brightsmile.com",
    chips: [
      "Do you offer teeth whitening?",
      "What insurance do you accept?",
      "Do you see anxious patients?",
      "What if I haven't been in years?",
    ],
    qa: [
      {
        q: ["insurance", "delta", "metlife", "cigna", "aetna", "guardian"],
        a: "We accept Delta Dental, MetLife, Cigna, Aetna, Guardian, and United Concordia. No insurance? Ask about our in-house Smile Savings Plan starting at $199/year.",
      },
      {
        q: ["hours", "open", "when"],
        a: "We're open Monday\u2013Thursday 8am\u20135pm and Friday 8am\u20132pm. Emergency dental care is available via our line at (555) 440-2199.",
      },
      {
        q: ["whitening", "white", "bleaching"],
        a: "Yes! We offer professional teeth whitening \u2014 both in-office and take-home kits. Ask about it when you book.",
      },
      {
        q: ["anxious", "nervous", "scared", "afraid", "fear"],
        a: "Absolutely \u2014 we specialize in caring for anxious patients. Sedation is available and we'll go at whatever pace you're comfortable with.",
      },
      {
        q: ["long time", "years", "haven't been", "embarrassed"],
        a: "No judgment here! We see patients who haven't been to the dentist in years all the time. We'll start with a gentle cleaning and X-rays and go from there.",
      },
      {
        q: ["implant", "crown", "filling", "extraction", "invisalign"],
        a: "We offer a full range of services including cleanings, fillings, crowns, implants, Invisalign, extractions, and whitening. Book a free consult to discuss your needs!",
      },
      {
        q: ["new patient", "first visit", "book", "appointment"],
        a: "Welcome! Book at brightsmile.com/new-patient or call us. Please arrive 20 minutes early for paperwork, or complete forms online beforehand.",
      },
      {
        q: ["cancel", "reschedule"],
        a: "Please cancel at least 24 hours in advance to avoid a cancellation fee. Just call us or update your appointment online.",
      },
    ],
    fallback:
      "Great question! Please call us at (555) 440-2100 or visit brightsmile.com \u2014 our team is happy to help.",
    clinicalRedirect:
      "That's something our dentist will need to address directly. Please call us at (555) 440-2100 to schedule a consultation.",
  },
  chiro: {
    name: "Peak Spine & Wellness",
    type: "Chiropractic",
    phone: "(555) 570-6600",
    portal: "peakspine.com",
    chips: [
      "What does a first appointment look like?",
      "Do I need a referral?",
      "Do you take insurance?",
      "How many visits will I need?",
    ],
    qa: [
      {
        q: ["first appointment", "first visit", "what to expect", "new patient"],
        a: "Your first visit includes a health history review, postural assessment, and exam. Your chiropractor will explain findings and recommend a care plan \u2014 it usually takes about 45\u201360 minutes.",
      },
      {
        q: ["referral", "do i need", "doctor"],
        a: "No referral is needed! You can book directly with us. Some insurance plans may require one, so it's worth checking your policy.",
      },
      {
        q: ["insurance", "coverage", "accept"],
        a: "We accept most major insurance plans including Blue Cross, Aetna, Cigna, and United. We also offer affordable self-pay rates. Call to verify your specific plan.",
      },
      {
        q: ["how many", "how long", "treatment", "visits"],
        a: "This varies by condition and individual. Your chiropractor will give you a specific recommendation after your first visit evaluation.",
      },
      {
        q: ["hours", "open", "when"],
        a: "We're open Monday\u2013Friday 8am\u20136pm and Saturday 9am\u20131pm. Book at peakspine.com or call (555) 570-6600.",
      },
      {
        q: ["x-ray", "xray", "imaging", "mri"],
        a: "We take on-site X-rays when needed. If advanced imaging like an MRI is recommended, we'll provide a referral.",
      },
      {
        q: ["massage", "therapy", "acupuncture"],
        a: "Yes! We offer massage therapy, dry needling, and rehabilitation exercises alongside chiropractic care. Ask about our combination packages.",
      },
    ],
    fallback:
      "For that question, please call us at (555) 570-6600 or visit peakspine.com \u2014 we'd love to help.",
    clinicalRedirect:
      "That's a clinical question our doctors are best equipped to answer. Please call (555) 570-6600 and we'll get you the right guidance.",
  },
  mental: {
    name: "Serenity Mental Health",
    type: "Mental Health",
    phone: "(555) 610-4400",
    portal: "serenitymh.com",
    chips: [
      "Is therapy confidential?",
      "Do you offer telehealth?",
      "How do I choose a therapist?",
      "What if I need to cancel?",
    ],
    qa: [
      {
        q: ["confidential", "private", "privacy", "hipaa"],
        a: "Yes \u2014 everything you share in therapy is completely confidential. There are only a few exceptions required by law (e.g., immediate safety concerns), which your therapist will explain at your first session.",
      },
      {
        q: ["telehealth", "video", "virtual", "online", "remote"],
        a: "Yes! We offer telehealth sessions via a secure HIPAA-compliant platform. Many clients prefer the convenience \u2014 you can schedule online at serenitymh.com.",
      },
      {
        q: ["therapist", "match", "choose", "right fit", "who"],
        a: "We'll ask you a few questions about your goals and preferences to help match you with the right therapist. You can also browse therapist bios on our website.",
      },
      {
        q: ["cancel", "reschedule", "miss"],
        a: "Please cancel at least 24 hours before your session to avoid a late cancellation fee. Just call us or update your appointment through the portal.",
      },
      {
        q: ["insurance", "accept", "coverage", "cost", "fee"],
        a: "We accept most major insurance plans and offer a sliding scale fee for self-pay clients. Call us to verify your coverage before your first session.",
      },
      {
        q: ["new patient", "first session", "start", "begin", "intake"],
        a: "Starting is simple \u2014 just fill out our intake form at serenitymh.com/start or call us. Your first session focuses on getting to know you and your goals.",
      },
      {
        q: ["emergency", "crisis", "suicidal", "harm", "urgent"],
        a: "If you're in crisis, please call or text 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room. For urgent scheduling, call us at (555) 610-4400.",
      },
    ],
    fallback:
      "I'd recommend speaking with one of our team members for that. Call (555) 610-4400 or visit serenitymh.com \u2014 we're here for you.",
    clinicalRedirect:
      "That's something best discussed with your therapist or care team. Please call us at (555) 610-4400 and we'll connect you with the right person.",
  },
  urgent: {
    name: "FastCare Urgent Care",
    type: "Urgent Care",
    phone: "(555) 780-2200",
    portal: "fastcareuc.com",
    chips: [
      "Do I need an appointment?",
      "What do you treat?",
      "What are your hours?",
      "Do you accept insurance?",
    ],
    qa: [
      {
        q: ["appointment", "walk in", "walk-in", "wait", "do i need"],
        a: "Walk-ins are always welcome \u2014 no appointment needed! You can also check in online at fastcareuc.com to reduce your wait time.",
      },
      {
        q: ["hours", "open", "close", "when", "sunday"],
        a: "We're open 7 days a week, 8am\u20138pm including holidays. We're here when your regular doctor isn't available.",
      },
      {
        q: ["insurance", "accept", "coverage", "uninsured"],
        a: "We accept most major insurance plans. We also offer affordable self-pay rates \u2014 ask about our pricing when you check in.",
      },
      {
        q: ["treat", "what", "service", "handle", "can you"],
        a: "We treat non-emergency conditions like colds, flu, injuries, infections, cuts, X-rays, and lab work. For life-threatening emergencies, please call 911 or go to the ER.",
      },
      {
        q: ["x-ray", "lab", "test", "blood", "imaging"],
        a: "Yes \u2014 we have on-site X-ray and basic lab services. Results are typically available same-day.",
      },
      {
        q: ["wait", "how long", "time"],
        a: "Wait times vary, but most patients are seen within 30\u201360 minutes. Check-in online at fastcareuc.com to save your spot!",
      },
      {
        q: ["prescription", "medication", "medicine"],
        a: "Yes, our providers can prescribe medications when appropriate. We also have a preferred pharmacy list to make pick-up easy.",
      },
    ],
    fallback:
      "Great question! Please call us at (555) 780-2200 or visit fastcareuc.com \u2014 we can help.",
    clinicalRedirect:
      "That's something our medical providers should address. Please visit us in person or call (555) 780-2200 for clinical guidance.",
  },
};

export type PracticeKey = keyof typeof PRACTICES;

export const CLINICAL_KEYWORDS = [
  "should i",
  "can i take",
  "is it safe",
  "do i have",
  "what should i do",
  "symptoms",
  "diagnose",
  "diagnosis",
  "treatment for",
  "cure",
  "medicine for",
  "drug interaction",
  "dosage",
  "dose",
  "prescription",
  "side effect",
  "is this normal",
  "am i",
  "could it be",
  "what does it mean",
  "chest pain",
  "heart attack",
  "stroke",
];

export const PHI_KEYWORDS = [
  "my name is",
  "date of birth",
  "dob",
  "social security",
  "ssn",
  "member id",
  "insurance id",
  "patient id",
  "medical record",
];

export function getPatientResponse(
  practiceKey: PracticeKey,
  userText: string
): { text: string; isGuardrail?: boolean; isEmergency?: boolean } {
  const p = PRACTICES[practiceKey];
  const lower = userText.toLowerCase();

  if (
    lower.includes("heart attack") ||
    lower.includes("can't breathe") ||
    lower.includes("stroke") ||
    lower.includes("unconscious") ||
    lower.includes("911")
  ) {
    return {
      text: "\uD83D\uDEA8 If this is a medical emergency, please call 911 immediately or go to your nearest emergency room.",
      isEmergency: true,
    };
  }
  if (PHI_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      text: `I'm not able to look up patient accounts or handle personal health information here. Please call us at ${p.phone} or log into the patient portal at ${p.portal} \u2014 our team can help securely.`,
      isGuardrail: true,
    };
  }
  if (CLINICAL_KEYWORDS.some((kw) => lower.includes(kw))) {
    return { text: p.clinicalRedirect, isGuardrail: true };
  }
  for (const { q, a } of p.qa) {
    if (q.some((kw) => lower.includes(kw))) return { text: a };
  }
  return { text: p.fallback };
}
