"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { delay } from "@/lib/mockAI";

const BUSINESSES = {
  retail: {
    name: "Harbor & Hues Boutique",
    color: "bg-pink-600",
    tagline: "Women's fashion & accessories",
    chips: [
      "What are your store hours?",
      "Do you offer free shipping?",
      "What's your return policy?",
      "Is there a loyalty program?",
    ],
    qa: [
      {
        q: ["hours", "open", "close", "when"],
        a: "We're open Monday–Saturday 10am–7pm and Sunday 11am–5pm. Stop by anytime!",
      },
      {
        q: ["return", "exchange", "refund"],
        a: "We accept returns within 30 days with a receipt. Items must be unworn with tags attached. Exchanges are always welcome!",
      },
      {
        q: ["shipping", "delivery", "ship"],
        a: "We offer free shipping on all orders over $75! Standard delivery takes 3–5 business days.",
      },
      {
        q: ["loyalty", "points", "reward"],
        a: "Yes! You earn 1 point per $1 spent, and every 100 points = $10 off. Ask us about signing up in-store or online.",
      },
      {
        q: ["sale", "discount", "promo"],
        a: "Right now we have 20% off all denim through end of month! Keep an eye on our Instagram for flash sales.",
      },
      {
        q: ["gift", "card"],
        a: "Gift cards are available in-store and online in any amount. They make a perfect gift!",
      },
      {
        q: ["parking", "location", "address", "where"],
        a: "We're at 248 Harbor Blvd, Suite 102. There's a free parking lot right behind the building — super easy to find!",
      },
    ],
    fallback:
      "Great question! I don't have that info handy, but our team would love to help. Reach us at hello@harborandhues.com or call (555) 820-4400.",
  },
  restaurant: {
    name: "Casa Verde Kitchen",
    color: "bg-green-700",
    tagline: "Mexican-American cuisine",
    chips: [
      "Do you take reservations?",
      "What are your hours?",
      "Do you have vegan options?",
      "When is happy hour?",
    ],
    qa: [
      {
        q: ["hours", "open", "close", "when"],
        a: "We're open Tuesday–Sunday 11am–9pm. We're closed on Mondays.",
      },
      {
        q: ["reservation", "book", "table"],
        a: "Absolutely! You can reserve via phone or OpenTable. Walk-ins are always welcome too — we do our best to seat you quickly.",
      },
      {
        q: ["vegan", "vegetarian", "gluten", "dietary", "allergy"],
        a: "Yes! We have gluten-free and vegan options throughout the menu. Just let your server know and they'll walk you through everything.",
      },
      {
        q: ["happy hour", "specials", "deals"],
        a: "Happy hour is Tuesday–Friday 3–6pm: $5 tacos and $6 margaritas. It's one of our favorites!",
      },
      {
        q: ["catering", "event", "party", "large group"],
        a: "We offer catering for parties of 20 or more. Reach out to catering@casaverde.com and we'll put together a custom menu.",
      },
      {
        q: ["parking", "location", "address", "where"],
        a: "We're at 512 Elm Street with free street parking right out front. No garage needed!",
      },
      {
        q: ["menu", "food", "dish"],
        a: "Our full menu is at casaverde.menu — we serve Mexican-American cuisine with fresh, locally-sourced ingredients.",
      },
    ],
    fallback:
      "I'd love to help with that! Reach us at (555) 310-7700 or stop by — our team will be happy to answer any questions.",
  },
  gym: {
    name: "Iron & Motion Fitness",
    color: "bg-orange-600",
    tagline: "Your goals. Our mission.",
    chips: [
      "How much is a membership?",
      "Do you offer a free trial?",
      "What classes do you have?",
      "What are your hours?",
    ],
    qa: [
      {
        q: ["hours", "open", "close", "when"],
        a: "We're open 5am–11pm weekdays and 7am–9pm on weekends. Always here when you need us!",
      },
      {
        q: ["membership", "cost", "price", "fee", "join", "sign up"],
        a: "Monthly memberships start at $39/mo. We also offer a 3-day free trial — no credit card required. Come check us out!",
      },
      {
        q: ["trial", "free", "try"],
        a: "Yes! We offer a free 3-day trial — just come in with a photo ID and we'll get you set up, no commitment needed.",
      },
      {
        q: ["class", "classes", "schedule", "yoga", "spin", "hiit"],
        a: "We offer HIIT, yoga, spin, boxing, and pilates — over 40 classes a week. Full schedule is on our app.",
      },
      {
        q: ["personal trainer", "trainer", "training"],
        a: "We have certified personal trainers available for 1-on-1 sessions. Sessions start at $60/hr — message us to get matched.",
      },
      {
        q: ["guest", "bring", "friend"],
        a: "Members can bring a guest for $10/visit. We love when people bring their workout buddies!",
      },
      {
        q: ["cancel", "pause", "freeze"],
        a: "You can cancel or pause your membership anytime with no fees. Just speak to the front desk or go to your account online.",
      },
    ],
    fallback:
      "Good question! For more details, call us at (555) 470-8800 or stop by the front desk — we're happy to help.",
  },
  hvac: {
    name: "Reliable Home Services",
    color: "bg-blue-700",
    tagline: "HVAC, plumbing & electrical",
    chips: [
      "Do you offer free estimates?",
      "How fast can you come out?",
      "What areas do you serve?",
      "Do you offer financing?",
    ],
    qa: [
      {
        q: ["estimate", "quote", "cost", "price", "how much"],
        a: "Yes, we offer free estimates on all jobs! Give us a call and we can usually schedule within 24 hours.",
      },
      {
        q: ["appointment", "schedule", "available", "how fast", "same day"],
        a: "We have same-day and next-day availability most of the time. Call us at (555) 290-5500 or book online.",
      },
      {
        q: ["area", "service area", "where", "location", "travel"],
        a: "We serve a 40-mile radius including the greater metro area and surrounding suburbs. Give us your zip and we'll confirm!",
      },
      {
        q: ["financing", "payment plan", "pay", "credit"],
        a: "Yes! We offer 0% financing for 12 months on jobs over $1,500. We accept all major credit cards too.",
      },
      {
        q: ["emergency", "urgent", "broken", "no heat", "no ac", "flooding"],
        a: "We have 24/7 emergency service! Call our emergency line at (555) 290-5599 and someone will be with you right away.",
      },
      {
        q: ["warranty", "guarantee", "work"],
        a: "All our work is backed by a 1-year labor warranty. Parts are covered by manufacturer warranties which we'll walk you through.",
      },
      {
        q: ["license", "insured", "certified"],
        a: "Absolutely — we're fully licensed, bonded, and insured. All technicians are certified in their trade. Happy to provide documentation.",
      },
    ],
    fallback:
      "Great question! Call us at (555) 290-5500 or fill out a form at reliablehomeservices.com and we'll get back to you quickly.",
  },
  salon: {
    name: "Glow & Go Salon",
    color: "bg-purple-600",
    tagline: "Hair • Color • Extensions",
    chips: [
      "How do I book an appointment?",
      "What services do you offer?",
      "What are your prices?",
      "Do you take walk-ins?",
    ],
    qa: [
      {
        q: ["book", "appointment", "schedule", "reserve"],
        a: "You can book online at glowandgo.com/book or call us at (555) 660-3300. We recommend booking at least 3 days ahead for color services.",
      },
      {
        q: ["hours", "open", "close", "when"],
        a: "We're open Tuesday–Saturday 9am–7pm and Sunday 10am–4pm. Closed Mondays.",
      },
      {
        q: ["service", "what do you", "offer", "do"],
        a: "We do haircuts, color, balayage, highlights, extensions, blowouts, and treatments. Full menu at glowandgo.com.",
      },
      {
        q: ["price", "cost", "how much", "rate"],
        a: "Prices vary by service and stylist. Cuts start at $55, color from $95. Book a free consultation and we'll give you an exact quote.",
      },
      {
        q: ["walk in", "walk-in", "without appointment"],
        a: "We do take walk-ins for cuts when space allows, but color and specialty services require booking. Call ahead to check!",
      },
      {
        q: ["parking", "location", "address", "where"],
        a: "We're at 77 Grove Lane — there's street parking and a small lot right next door.",
      },
      {
        q: ["cancel", "reschedule", "change"],
        a: "You can cancel or reschedule up to 24 hours before your appointment with no fee. Just call or use our online booking system.",
      },
    ],
    fallback:
      "I'm not sure about that one! Our stylists at Glow & Go would be happy to help — call (555) 660-3300 or visit us in person.",
  },
};

type BizKey = keyof typeof BUSINESSES;

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
  ts: Date;
}

function getAIResponse(bizKey: BizKey, userText: string): string {
  const biz = BUSINESSES[bizKey];
  const lower = userText.toLowerCase();
  for (const { q, a } of biz.qa) {
    if (q.some((kw) => lower.includes(kw))) return a;
  }
  return biz.fallback;
}

export default function ChatWidgetDemo() {
  const [bizKey, setBizKey] = useState<BizKey>("retail");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chipsUsed, setChipsUsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const biz = BUSINESSES[bizKey];

  function switchBiz(key: BizKey) {
    setBizKey(key);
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
          text: `Hi there! 👋 Welcome to ${biz.name}. How can I help you today?`,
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
    await delay(900 + Math.random() * 600);
    const aiText = getAIResponse(bizKey, text);
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + 1, role: "bot", text: aiText, ts: new Date() },
    ]);
    setTyping(false);
  }

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-teal-600 hover:underline mb-6 block">
        ← Back to demos
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold bg-teal-100 text-teal-700 px-2 py-1 rounded-full">
          Demo 7
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">24/7 AI Customer Support Chat</h1>
        <p className="text-gray-500 text-sm mt-1">
          Answers customers instantly — even when you're closed
        </p>
      </div>

      {/* Business switcher */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
          Choose a business type
        </p>
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(BUSINESSES) as BizKey[]).map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => switchBiz(key)}
              className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                bizKey === key
                  ? "border-teal-400 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {BUSINESSES[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Mock website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        {/* Mock nav */}
        <div className={`${biz.color} px-6 py-3 flex items-center justify-between`}>
          <span className="text-white font-bold text-lg">{biz.name}</span>
          <div className="flex gap-6 text-white text-sm opacity-80">
            {["Home", "About", "Services", "Contact"].map((n) => (
              <span key={n} className="cursor-default hidden sm:block">
                {n}
              </span>
            ))}
          </div>
        </div>

        {/* Mock hero */}
        <div className="px-8 py-10 text-center border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Welcome
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{biz.name}</h2>
          <p className="text-gray-500 text-sm">{biz.tagline}</p>
          <div className="mt-4 flex justify-center gap-3">
            <div className="h-2.5 bg-gray-200 rounded-full w-20" />
            <div className="h-2.5 bg-gray-200 rounded-full w-28" />
            <div className="h-2.5 bg-gray-200 rounded-full w-16" />
          </div>
        </div>

        {/* Mock content */}
        <div className="px-8 py-6 opacity-40">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-100 rounded-xl" />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2.5 bg-gray-200 rounded w-full" />
            <div className="h-2.5 bg-gray-200 rounded w-4/5" />
            <div className="h-2.5 bg-gray-200 rounded w-3/5" />
          </div>
        </div>

        {/* Chat bubble */}
        {!open && (
          <button
            type="button"
            onClick={openChat}
            className={`absolute bottom-5 right-5 ${biz.color} text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 transition-transform`}
          >
            💬
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white animate-pulse" />
          </button>
        )}

        {/* Chat window */}
        {open && (
          <div
            className="absolute bottom-5 right-5 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            style={{ maxHeight: 420 }}
          >
            {/* Header */}
            <div className={`${biz.color} px-4 py-3 flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold text-white">
                  {biz.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">{biz.name}</p>
                  <p className="text-white/70 text-xs">Typically replies instantly</p>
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
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? `${biz.color} text-white rounded-br-sm`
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

            {/* Chips (first message only) */}
            {!chipsUsed && messages.length === 1 && (
              <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-1.5">
                {biz.chips.map((chip) => (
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
                placeholder="Type a message…"
                className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-gray-400"
              />
              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={typing || !input.trim()}
                className={`${biz.color} disabled:opacity-50 text-white text-xs px-3 py-2 rounded-xl font-semibold`}
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selling points */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {[
          ["🕐", "Answers customers 24/7 — even when you're closed"],
          ["💬", "Handles FAQs so your team handles real problems"],
          ["🚀", "Set up in under a day with your own business info"],
          ["📊", "Every conversation logged — see what customers ask"],
        ].map(([icon, text]) => (
          <div
            key={text}
            className="bg-teal-50 border border-teal-100 rounded-xl p-4 flex items-start gap-3"
          >
            <span className="text-lg">{icon}</span>
            <span className="text-sm text-teal-800">{text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 bg-gray-900 rounded-2xl p-6 text-center">
        <p className="text-white font-semibold mb-1">Want this on your website?</p>
        <p className="text-gray-400 text-sm mb-4">
          We set it up with your real business info in under a day
        </p>
        <button
          type="button"
          className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Talk to Us →
        </button>
      </div>
    </div>
  );
}
