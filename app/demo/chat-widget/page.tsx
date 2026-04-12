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

const BUSINESSES = {
  retail: {
    name: "Harbor & Hues Boutique",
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
        a: "We're open Monday\u2013Saturday 10am\u20137pm and Sunday 11am\u20135pm. Stop by anytime!",
      },
      {
        q: ["return", "exchange", "refund"],
        a: "We accept returns within 30 days with a receipt. Items must be unworn with tags attached. Exchanges are always welcome!",
      },
      {
        q: ["shipping", "delivery", "ship"],
        a: "We offer free shipping on all orders over $75! Standard delivery takes 3\u20135 business days.",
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
        a: "We're at 248 Harbor Blvd, Suite 102. There's a free parking lot right behind the building \u2014 super easy to find!",
      },
    ],
    fallback:
      "Great question! I don't have that info handy, but our team would love to help. Reach us at hello@harborandhues.com or call (555) 820-4400.",
  },
  restaurant: {
    name: "Casa Verde Kitchen",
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
        a: "We're open Tuesday\u2013Sunday 11am\u20139pm. We're closed on Mondays.",
      },
      {
        q: ["reservation", "book", "table"],
        a: "Absolutely! You can reserve via phone or OpenTable. Walk-ins are always welcome too \u2014 we do our best to seat you quickly.",
      },
      {
        q: ["vegan", "vegetarian", "gluten", "dietary", "allergy"],
        a: "Yes! We have gluten-free and vegan options throughout the menu. Just let your server know and they'll walk you through everything.",
      },
      {
        q: ["happy hour", "specials", "deals"],
        a: "Happy hour is Tuesday\u2013Friday 3\u20136pm: $5 tacos and $6 margaritas. It's one of our favorites!",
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
        a: "Our full menu is at casaverde.menu \u2014 we serve Mexican-American cuisine with fresh, locally-sourced ingredients.",
      },
    ],
    fallback:
      "I'd love to help with that! Reach us at (555) 310-7700 or stop by \u2014 our team will be happy to answer any questions.",
  },
  gym: {
    name: "Iron & Motion Fitness",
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
        a: "We're open 5am\u201311pm weekdays and 7am\u20139pm on weekends. Always here when you need us!",
      },
      {
        q: ["membership", "cost", "price", "fee", "join", "sign up"],
        a: "Monthly memberships start at $39/mo. We also offer a 3-day free trial \u2014 no credit card required. Come check us out!",
      },
      {
        q: ["trial", "free", "try"],
        a: "Yes! We offer a free 3-day trial \u2014 just come in with a photo ID and we'll get you set up, no commitment needed.",
      },
      {
        q: ["class", "classes", "schedule", "yoga", "spin", "hiit"],
        a: "We offer HIIT, yoga, spin, boxing, and pilates \u2014 over 40 classes a week. Full schedule is on our app.",
      },
      {
        q: ["personal trainer", "trainer", "training"],
        a: "We have certified personal trainers available for 1-on-1 sessions. Sessions start at $60/hr \u2014 message us to get matched.",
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
      "Good question! For more details, call us at (555) 470-8800 or stop by the front desk \u2014 we're happy to help.",
  },
  hvac: {
    name: "Reliable Home Services",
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
        a: "Absolutely \u2014 we're fully licensed, bonded, and insured. All technicians are certified in their trade. Happy to provide documentation.",
      },
    ],
    fallback:
      "Great question! Call us at (555) 290-5500 or fill out a form at reliablehomeservices.com and we'll get back to you quickly.",
  },
  salon: {
    name: "Glow & Go Salon",
    tagline: "Hair \u2022 Color \u2022 Extensions",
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
        a: "We're open Tuesday\u2013Saturday 9am\u20137pm and Sunday 10am\u20134pm. Closed Mondays.",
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
        a: "We're at 77 Grove Lane \u2014 there's street parking and a small lot right next door.",
      },
      {
        q: ["cancel", "reschedule", "change"],
        a: "You can cancel or reschedule up to 24 hours before your appointment with no fee. Just call or use our online booking system.",
      },
    ],
    fallback:
      "I'm not sure about that one! Our stylists at Glow & Go would be happy to help \u2014 call (555) 660-3300 or visit us in person.",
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

  function switchBiz(key: string) {
    setBizKey(key as BizKey);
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
          text: `Hi there! \uD83D\uDC4B Welcome to ${biz.name}. How can I help you today?`,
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

  const bizOptions = (Object.keys(BUSINESSES) as BizKey[]).map((key) => ({
    key,
    label: BUSINESSES[key].name,
  }));

  return (
    <DemoLayout
      demoNumber={7}
      title="24/7 AI Customer Support Chat"
      subtitle="Answers customers instantly \u2014 even when you're closed"
      maxWidth="lg"
    >
      <BusinessSwitcher options={bizOptions} activeKey={bizKey} onSelect={switchBiz} />

      {/* Mock website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        {/* Mock nav */}
        <div className="bg-brand-400 px-6 py-3 flex items-center justify-between">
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
            style={{ maxHeight: 420 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="bg-brand-400 px-4 py-3 flex items-center justify-between">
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
                  &times;
                </button>
              </div>

              {/* Messages */}
              <div
                className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50"
                style={{ maxHeight: 260 }}
              >
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} role={msg.role} text={msg.text} timestamp={msg.ts} />
                ))}
                {typing && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>

              {/* Chips */}
              {!chipsUsed && messages.length === 1 && (
                <SuggestionChips chips={biz.chips} onSelect={sendMessage} />
              )}

              {/* Input */}
              <ChatInput
                value={input}
                onChange={setInput}
                onSend={() => sendMessage(input)}
                disabled={typing}
              />
            </div>
          </div>
        )}
      </div>

      <SellingPointsGrid
        points={[
          ["\uD83D\uDD50", "Answers customers 24/7 \u2014 even when you're closed"],
          ["\uD83D\uDCAC", "Handles FAQs so your team handles real problems"],
          ["\uD83D\uDE80", "Set up in under a day with your own business info"],
          ["\uD83D\uDCCA", "Every conversation logged \u2014 see what customers ask"],
        ]}
      />

      <CtaSection
        title="Want this on your website?"
        subtitle="We set it up with your real business info in under a day"
        buttonText="Talk to Us \u2192"
      />
    </DemoLayout>
  );
}
