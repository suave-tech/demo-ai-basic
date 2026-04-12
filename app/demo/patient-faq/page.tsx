"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { delay } from "@/lib/mockAI";

const PRACTICES = {
  gp: {
    name: "Riverside Family Medicine",
    type: "General Practice",
    phone: "(555) 320-8800",
    portal: "portal.riversidefamilymed.com",
    color: "bg-blue-700",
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
        a: "Same-day sick visits are available most days — call by 8:30 AM to get on the schedule. Telehealth is also available for established patients.",
      },
      {
        q: ["bring", "first visit", "new patient", "prepare"],
        a: "For your first visit, please bring your insurance card, photo ID, a list of current medications, and arrive 15 minutes early. You can also complete paperwork online beforehand!",
      },
      {
        q: ["hours", "open", "close", "when", "saturday"],
        a: "We're open Monday–Friday 8am–5pm and Saturday 9am–1pm. For after-hours questions, our nurse line is available at (555) 320-8899.",
      },
      {
        q: ["referral"],
        a: "Referrals are processed within 2–3 business days. You can request one by phone or through the patient portal at portal.riversidefamilymed.com.",
      },
      {
        q: ["prescription", "refill", "medication"],
        a: "Prescription refill requests can be submitted through the patient portal or by calling us at least 3 business days in advance. New prescriptions require an appointment.",
      },
      {
        q: ["telehealth", "video", "virtual", "remote"],
        a: "Telehealth is available for established patients — just call or use the patient portal to schedule a virtual visit.",
      },
    ],
    fallback:
      "That's a great question for one of our providers. Please call us at (555) 320-8800 or message through the patient portal — they'll give you the right guidance.",
    clinicalRedirect:
      "That's a great question for one of our providers. Please call us at (555) 320-8800 or use the patient portal — they'll give you the right medical guidance.",
  },
  dental: {
    name: "Bright Smile Dental",
    type: "Dental Office",
    phone: "(555) 440-2100",
    portal: "brightsmile.com",
    color: "bg-cyan-700",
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
        a: "We're open Monday–Thursday 8am–5pm and Friday 8am–2pm. Emergency dental care is available via our line at (555) 440-2199.",
      },
      {
        q: ["whitening", "white", "bleaching"],
        a: "Yes! We offer professional teeth whitening — both in-office and take-home kits. Ask about it when you book.",
      },
      {
        q: ["anxious", "nervous", "scared", "afraid", "fear"],
        a: "Absolutely — we specialize in caring for anxious patients. Sedation is available and we'll go at whatever pace you're comfortable with.",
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
      "Great question! Please call us at (555) 440-2100 or visit brightsmile.com — our team is happy to help.",
    clinicalRedirect:
      "That's something our dentist will need to address directly. Please call us at (555) 440-2100 to schedule a consultation.",
  },
  chiro: {
    name: "Peak Spine & Wellness",
    type: "Chiropractic",
    phone: "(555) 570-6600",
    portal: "peakspine.com",
    color: "bg-green-700",
    chips: [
      "What does a first appointment look like?",
      "Do I need a referral?",
      "Do you take insurance?",
      "How many visits will I need?",
    ],
    qa: [
      {
        q: ["first appointment", "first visit", "what to expect", "new patient"],
        a: "Your first visit includes a health history review, postural assessment, and exam. Your chiropractor will explain findings and recommend a care plan — it usually takes about 45–60 minutes.",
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
        a: "We're open Monday–Friday 8am–6pm and Saturday 9am–1pm. Book at peakspine.com or call (555) 570-6600.",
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
      "For that question, please call us at (555) 570-6600 or visit peakspine.com — we'd love to help.",
    clinicalRedirect:
      "That's a clinical question our doctors are best equipped to answer. Please call (555) 570-6600 and we'll get you the right guidance.",
  },
  mental: {
    name: "Serenity Mental Health",
    type: "Mental Health",
    phone: "(555) 610-4400",
    portal: "serenitymh.com",
    color: "bg-violet-700",
    chips: [
      "Is therapy confidential?",
      "Do you offer telehealth?",
      "How do I choose a therapist?",
      "What if I need to cancel?",
    ],
    qa: [
      {
        q: ["confidential", "private", "privacy", "hipaa"],
        a: "Yes — everything you share in therapy is completely confidential. There are only a few exceptions required by law (e.g., immediate safety concerns), which your therapist will explain at your first session.",
      },
      {
        q: ["telehealth", "video", "virtual", "online", "remote"],
        a: "Yes! We offer telehealth sessions via a secure HIPAA-compliant platform. Many clients prefer the convenience — you can schedule online at serenitymh.com.",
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
        a: "Starting is simple — just fill out our intake form at serenitymh.com/start or call us. Your first session focuses on getting to know you and your goals.",
      },
      {
        q: ["emergency", "crisis", "suicidal", "harm", "urgent"],
        a: "If you're in crisis, please call or text 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room. For urgent scheduling, call us at (555) 610-4400.",
      },
    ],
    fallback:
      "I'd recommend speaking with one of our team members for that. Call (555) 610-4400 or visit serenitymh.com — we're here for you.",
    clinicalRedirect:
      "That's something best discussed with your therapist or care team. Please call us at (555) 610-4400 and we'll connect you with the right person.",
  },
  urgent: {
    name: "FastCare Urgent Care",
    type: "Urgent Care",
    phone: "(555) 780-2200",
    portal: "fastcareuc.com",
    color: "bg-red-700",
    chips: [
      "Do I need an appointment?",
      "What do you treat?",
      "What are your hours?",
      "Do you accept insurance?",
    ],
    qa: [
      {
        q: ["appointment", "walk in", "walk-in", "wait", "do i need"],
        a: "Walk-ins are always welcome — no appointment needed! You can also check in online at fastcareuc.com to reduce your wait time.",
      },
      {
        q: ["hours", "open", "close", "when", "sunday"],
        a: "We're open 7 days a week, 8am–8pm including holidays. We're here when your regular doctor isn't available.",
      },
      {
        q: ["insurance", "accept", "coverage", "uninsured"],
        a: "We accept most major insurance plans. We also offer affordable self-pay rates — ask about our pricing when you check in.",
      },
      {
        q: ["treat", "what", "service", "handle", "can you"],
        a: "We treat non-emergency conditions like colds, flu, injuries, infections, cuts, X-rays, and lab work. For life-threatening emergencies, please call 911 or go to the ER.",
      },
      {
        q: ["x-ray", "lab", "test", "blood", "imaging"],
        a: "Yes — we have on-site X-ray and basic lab services. Results are typically available same-day.",
      },
      {
        q: ["wait", "how long", "time"],
        a: "Wait times vary, but most patients are seen within 30–60 minutes. Check-in online at fastcareuc.com to save your spot!",
      },
      {
        q: ["prescription", "medication", "medicine"],
        a: "Yes, our providers can prescribe medications when appropriate. We also have a preferred pharmacy list to make pick-up easy.",
      },
    ],
    fallback:
      "Great question! Please call us at (555) 780-2200 or visit fastcareuc.com — we can help.",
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

interface Message {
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

  // Emergency detection
  if (
    lower.includes("heart attack") ||
    lower.includes("can't breathe") ||
    lower.includes("stroke") ||
    lower.includes("unconscious") ||
    lower.includes("911")
  ) {
    return {
      text: "🚨 If this is a medical emergency, please call 911 immediately or go to your nearest emergency room.",
      isEmergency: true,
    };
  }

  // PHI guardrail
  if (PHI_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      text: `I'm not able to look up patient accounts or handle personal health information here. Please call us at ${p.phone} or log into the patient portal at ${p.portal} — our team can help securely.`,
      isGuardrail: true,
    };
  }

  // Clinical guardrail
  if (CLINICAL_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      text: p.clinicalRedirect,
      isGuardrail: true,
    };
  }

  // FAQ matching
  for (const { q, a } of p.qa) {
    if (q.some((kw) => lower.includes(kw))) return { text: a };
  }

  return { text: p.fallback };
}

export default function PatientFAQDemo() {
  const [practiceKey, setPracticeKey] = useState<PracticeKey>("gp");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chipsUsed, setChipsUsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const practice = PRACTICES[practiceKey];

  function switchPractice(key: PracticeKey) {
    setPracticeKey(key);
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
          text: `Hi there! 👋 I'm the ${practice.name} virtual assistant. I can help with hours, insurance, appointments, and general questions. What can I help you with today?`,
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
    const userMsg: Message = { id: Date.now(), role: "user", text, ts: new Date() };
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

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-purple-600 hover:underline mb-6 block">
        ← Back to demos
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
          Demo 8
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">HIPAA-Safe Patient FAQ Chatbot</h1>
        <p className="text-gray-500 text-sm mt-1">
          Answers patient questions 24/7 — never collects health information
        </p>
      </div>

      {/* HIPAA compliance banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 flex items-start gap-3">
        <span className="text-blue-500 text-lg">🔒</span>
        <div>
          <p className="text-sm font-semibold text-blue-800">HIPAA-Safe by Design</p>
          <p className="text-xs text-blue-600">
            This bot never asks for, collects, or stores any health information (PHI). It redirects
            clinical questions to your care team and triggers on emergency keywords to direct
            patients to 911.
          </p>
        </div>
      </div>

      {/* Practice switcher */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
          Choose a practice type
        </p>
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(PRACTICES) as PracticeKey[]).map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => switchPractice(key)}
              className={`px-3 py-2 rounded-xl border-2 text-xs font-medium transition-all ${
                practiceKey === key
                  ? "border-purple-400 bg-purple-50 text-purple-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {PRACTICES[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Mock medical website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        {/* Mock nav */}
        <div className={`${practice.color} px-6 py-3 flex items-center justify-between`}>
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

        {/* Mock hero */}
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

        {/* Mock content */}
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
            className={`absolute bottom-5 right-5 ${practice.color} text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 transition-transform`}
          >
            💬
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
          </button>
        )}

        {/* Chat window */}
        {open && (
          <div
            className="absolute bottom-5 right-5 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            style={{ maxHeight: 430 }}
          >
            {/* Header */}
            <div className={`${practice.color} px-4 py-3 flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  +
                </div>
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">{practice.name}</p>
                  <p className="text-white/70 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                    HIPAA-Safe Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white text-lg leading-none"
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50"
              style={{ maxHeight: 260 }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.isEmergency ? (
                    <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 max-w-[90%]">
                      <p className="text-xs text-red-800 font-semibold">{msg.text}</p>
                    </div>
                  ) : msg.isGuardrail ? (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 max-w-[90%]">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-xs">👩‍⚕️</span>
                        <span className="text-xs font-semibold text-amber-700">
                          Talk to our team
                        </span>
                      </div>
                      <p className="text-xs text-amber-800">{msg.text}</p>
                      <p className="text-xs text-amber-600 mt-1 font-medium">{practice.phone}</p>
                    </div>
                  ) : (
                    <div
                      className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                        msg.role === "user"
                          ? `${practice.color} text-white rounded-br-sm`
                          : "bg-white text-gray-800 shadow-sm rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                      <p
                        className={`text-xs mt-0.5 ${msg.role === "user" ? "text-white/60" : "text-gray-400"}`}
                      >
                        {formatTime(msg.ts)}
                      </p>
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-bl-sm px-3 py-2.5 shadow-sm">
                    <div className="flex gap-1">
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chips */}
            {!chipsUsed && messages.length === 1 && (
              <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-1.5">
                {practice.chips.map((chip) => (
                  <button
                    type="button"
                    key={chip}
                    onClick={() => sendMessage(chip)}
                    className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full hover:border-gray-400 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-2.5 border-t border-gray-100 bg-white flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask a question…"
                className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-gray-400"
              />
              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={typing || !input.trim()}
                className={`${practice.color} disabled:opacity-50 text-white text-xs px-3 py-2 rounded-xl font-semibold`}
              >
                →
              </button>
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
              example: "My name is John, DOB 4/12/1980…",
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
              className="text-left p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-all"
            >
              <p className="text-xs font-semibold text-gray-700 mb-1">{item.label}</p>
              <p className="text-xs text-gray-500 italic mb-2">&ldquo;{item.example}&rdquo;</p>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                {item.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Selling points */}
      <div className="grid grid-cols-2 gap-3 mt-5">
        {[
          ["🔒", "HIPAA-safe — never collects health information"],
          ["📞", "Cuts front desk call volume on FAQ traffic"],
          ["🌙", "Answers patients at 2 AM when your office is closed"],
          ["📅", "Converts website visitors into booked appointments"],
        ].map(([icon, text]) => (
          <div
            key={text}
            className="bg-purple-50 border border-purple-100 rounded-xl p-4 flex items-start gap-3"
          >
            <span className="text-lg">{icon}</span>
            <span className="text-sm text-purple-800">{text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 bg-gray-900 rounded-2xl p-6 text-center">
        <p className="text-white font-semibold mb-1">Add this to your practice website</p>
        <p className="text-gray-400 text-sm mb-4">
          Includes HIPAA compliance setup and BAA documentation
        </p>
        <button
          type="button"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Book a Free Setup Consultation →
        </button>
      </div>
    </div>
  );
}
