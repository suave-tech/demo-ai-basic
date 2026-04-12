"use client";
import { useEffect, useRef, useState } from "react";
import { TypingIndicator } from "@/components/atoms/TypingIndicator";
import { BusinessSwitcher } from "@/components/molecules/BusinessSwitcher";
import { ChatInput } from "@/components/molecules/ChatInput";
import { ChatMessage } from "@/components/molecules/ChatMessage";
import { SuggestionChips } from "@/components/molecules/SuggestionChips";
import { CtaSection } from "@/components/organisms/CtaSection";
import { SellingPointsGrid } from "@/components/organisms/SellingPointsGrid";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { delay } from "@/lib/mockAI";

const PRACTICES = {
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

type PracticeKey = keyof typeof PRACTICES;

const CLINICAL_KEYWORDS = [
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

const PHI_KEYWORDS = [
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

interface Msg {
  id: number;
  role: "bot" | "user";
  text: string;
  ts: Date;
  isGuardrail?: boolean;
  isEmergency?: boolean;
}

function getPatientResponse(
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

export default function PatientFAQDemo() {
  const [practiceKey, setPracticeKey] = useState<PracticeKey>("gp");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chipsUsed, setChipsUsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const practice = PRACTICES[practiceKey];

  function switchPractice(key: string) {
    setPracticeKey(key as PracticeKey);
    setMessages([]);
    setOpen(false);
    setChipsUsed(false);
  }

  function openChat() {
    if (messages.length === 0) {
      setMessages([
        {
          id: 0,
          role: "bot",
          text: `Hi there! \uD83D\uDC4B I'm the ${practice.name} virtual assistant. I can help with hours, insurance, appointments, and general questions. What can I help you with today?`,
          ts: new Date(),
        },
      ]);
    }
    setOpen(true);
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  async function sendMessage(text: string) {
    if (!text.trim() || typing) return;
    setChipsUsed(true);
    setInput("");
    const userMsg: Msg = { id: Date.now(), role: "user", text, ts: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    await delay(800 + Math.random() * 500);
    const res = getPatientResponse(practiceKey, text);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        role: "bot",
        text: res.text,
        ts: new Date(),
        isGuardrail: res.isGuardrail,
        isEmergency: res.isEmergency,
      },
    ]);
    setTyping(false);
  }

  const practiceOptions = (Object.keys(PRACTICES) as PracticeKey[]).map((key) => ({
    key,
    label: PRACTICES[key].name,
  }));

  return (
    <DemoLayout
      demoNumber={8}
      title="HIPAA-Safe Patient FAQ Chatbot"
      subtitle="Answers patient questions 24/7 \u2014 never collects health information"
      maxWidth="lg"
    >
      {/* HIPAA compliance banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 flex items-start gap-3">
        <span className="text-blue-500 text-lg">&#x1F512;</span>
        <div>
          <p className="text-sm font-semibold text-blue-800">HIPAA-Safe by Design</p>
          <p className="text-xs text-blue-600">
            This bot never asks for, collects, or stores any health information (PHI). It redirects
            clinical questions to your care team and triggers on emergency keywords to direct
            patients to 911.
          </p>
        </div>
      </div>

      <BusinessSwitcher
        options={practiceOptions}
        activeKey={practiceKey}
        onSelect={switchPractice}
        label="Choose a practice type"
      />

      {/* Mock medical website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        <div className="bg-brand-400 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              +
            </div>
            <span className="text-white font-bold">{practice.name}</span>
          </div>
          <div className="flex gap-5 text-white text-sm opacity-80">
            {["Patients", "Services", "Providers", "Contact"].map((n) => (
              <span key={n} className="cursor-default hidden sm:block text-xs">
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="px-8 py-8 text-center border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
            {practice.type}
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{practice.name}</h2>
          <p className="text-gray-500 text-sm">Compassionate care for you and your family</p>
          <div className="mt-4 flex justify-center gap-3">
            <div className="h-2.5 bg-gray-200 rounded-full w-24" />
            <div className="h-2.5 bg-gray-200 rounded-full w-20" />
            <div className="h-2.5 bg-gray-200 rounded-full w-28" />
          </div>
        </div>

        <div className="px-8 py-6 opacity-40">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl" />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2.5 bg-gray-200 rounded w-full" />
            <div className="h-2.5 bg-gray-200 rounded w-3/4" />
          </div>
        </div>

        {/* Chat bubble */}
        {!open && (
          <button
            type="button"
            onClick={openChat}
            className="absolute bottom-5 right-5 bg-brand-400 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 hover:bg-brand-500 transition-transform"
          >
            &#x1F4AC;
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-lime-400 rounded-full border-2 border-white animate-pulse" />
          </button>
        )}

        {/* Chat window */}
        {open && (
          <div
            className="absolute bottom-5 right-5 w-80 flex flex-col overflow-hidden"
            style={{ maxHeight: 430 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
              <div className="bg-brand-400 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white">
                    +
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold leading-tight">
                      {practice.name}
                    </p>
                    <p className="text-white/70 text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-lime-400 rounded-full inline-block" />
                      HIPAA-Safe Assistant
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-white/70 hover:text-white text-lg leading-none"
                >
                  &times;
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50"
                style={{ maxHeight: 260 }}
              >
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    role={msg.role}
                    text={msg.text}
                    timestamp={msg.ts}
                    variant={
                      msg.isEmergency ? "emergency" : msg.isGuardrail ? "guardrail" : "default"
                    }
                    guardrailLabel={msg.isGuardrail ? "Talk to our team" : undefined}
                    guardrailPhone={msg.isGuardrail ? practice.phone : undefined}
                  />
                ))}
                {typing && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>

              {!chipsUsed && messages.length === 1 && (
                <SuggestionChips chips={practice.chips} onSelect={sendMessage} />
              )}

              <ChatInput
                value={input}
                onChange={setInput}
                onSend={() => sendMessage(input)}
                disabled={typing}
                placeholder="Ask a question\u2026"
              />
            </div>
          </div>
        )}
      </div>

      {/* Guardrail examples */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
          Try these to see HIPAA guardrails in action
        </p>
        <div className="grid sm:grid-cols-3 gap-2">
          {[
            {
              label: "Clinical question",
              example: "I've had a headache for 3 days, what should I do?",
              tag: "Redirects to care team",
            },
            {
              label: "PHI attempt",
              example: "My name is John, DOB 4/12/1980\u2026",
              tag: "Blocks personal info",
            },
            {
              label: "Emergency",
              example: "I think I'm having a heart attack",
              tag: "Directs to 911",
            },
          ].map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => {
                if (!open) openChat();
                setTimeout(() => sendMessage(item.example), 100);
              }}
              className="text-left p-3 border border-gray-200 rounded-xl hover:border-brand-300 hover:bg-brand-50 transition-all"
            >
              <p className="text-xs font-semibold text-gray-700 mb-1">{item.label}</p>
              <p className="text-xs text-gray-500 italic mb-2">&ldquo;{item.example}&rdquo;</p>
              <span className="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-medium">
                {item.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      <SellingPointsGrid
        points={[
          ["\uD83D\uDD12", "HIPAA-safe \u2014 never collects health information"],
          ["\uD83D\uDCDE", "Cuts front desk call volume on FAQ traffic"],
          ["\uD83C\uDF19", "Answers patients at 2 AM when your office is closed"],
          ["\uD83D\uDCC5", "Converts website visitors into booked appointments"],
        ]}
      />

      <CtaSection
        title="Add this to your practice website"
        subtitle="Includes HIPAA compliance setup and BAA documentation"
        buttonText="Book a Free Setup Consultation \u2192"
      />
    </DemoLayout>
  );
}
