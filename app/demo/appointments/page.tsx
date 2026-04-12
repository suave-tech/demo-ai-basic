"use client";
import Link from "next/link";
import { useState } from "react";
import { type AppointmentMessages, generateAppointmentMessages } from "@/lib/mockAI";

const BUSINESS_CONFIGS = {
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

type BizKey = keyof typeof BUSINESS_CONFIGS;

const SEND_TIMES = [
  { key: "confirmation", label: "Confirmation", timing: "Sent immediately", icon: "✅" },
  { key: "reminder", label: "Reminder", timing: "Sent 24 hrs before", icon: "🔔" },
  { key: "follow_up", label: "Follow-Up", timing: "Sent 2 hrs after", icon: "⭐" },
];

export default function AppointmentsDemo() {
  const [bizKey, setBizKey] = useState<BizKey>("salon");
  const biz = BUSINESS_CONFIGS[bizKey];

  const [form, setForm] = useState({
    clientName: "Sarah",
    service: biz.services[0],
    date: "2026-04-17",
    time: "2:00 PM",
    provider: biz.providers[0],
    notes: "",
  });

  const [messages, setMessages] = useState<AppointmentMessages | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function switchBiz(key: BizKey) {
    setBizKey(key);
    const cfg = BUSINESS_CONFIGS[key];
    setForm((f) => ({ ...f, service: cfg.services[0], provider: cfg.providers[0] }));
    setMessages(null);
  }

  function setField(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleBook() {
    setLoading(true);
    setMessages(null);
    const result = await generateAppointmentMessages({
      businessName: biz.name,
      businessType: biz.label,
      ...form,
    });
    setMessages(result);
    setLoading(false);
  }

  function copyMsg(key: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-sky-600 hover:underline mb-6 block">
        ← Back to demos
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold bg-sky-100 text-sky-700 px-2 py-1 rounded-full">
          Demo 5
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">
          Smart Appointment Booking & Follow-Up
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Automatic confirmations, reminders, and reviews — hands-free
        </p>
      </div>

      {/* Business type tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(Object.keys(BUSINESS_CONFIGS) as BizKey[]).map((key) => {
          const cfg = BUSINESS_CONFIGS[key];
          return (
            <button
              type="button"
              key={key}
              onClick={() => switchBiz(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                bizKey === key
                  ? "border-sky-400 bg-sky-50 text-sky-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              <span>{cfg.icon}</span>
              {cfg.label}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Booking form */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xl">{biz.icon}</span>
            <div>
              <h2 className="font-semibold text-gray-900">{biz.name}</h2>
              <p className="text-xs text-gray-500">Book an appointment</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="client-name"
                className="text-xs font-semibold text-gray-500 block mb-1"
              >
                Client First Name *
              </label>
              <input
                id="client-name"
                value={form.clientName}
                onChange={(e) => setField("clientName", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400"
                placeholder="e.g. Sarah"
              />
            </div>

            <div>
              <label htmlFor="service" className="text-xs font-semibold text-gray-500 block mb-1">
                Service *
              </label>
              <select
                id="service"
                value={form.service}
                onChange={(e) => setField("service", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400"
              >
                {biz.services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="appt-date"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Date *
                </label>
                <input
                  id="appt-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setField("date", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label
                  htmlFor="appt-time"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Time *
                </label>
                <select
                  id="appt-time"
                  value={form.time}
                  onChange={(e) => setField("time", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400"
                >
                  {[
                    "9:00 AM",
                    "10:00 AM",
                    "11:00 AM",
                    "12:00 PM",
                    "1:00 PM",
                    "2:00 PM",
                    "3:00 PM",
                    "4:00 PM",
                    "5:00 PM",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="appt-provider"
                className="text-xs font-semibold text-gray-500 block mb-1"
              >
                Provider
              </label>
              <select
                id="appt-provider"
                value={form.provider}
                onChange={(e) => setField("provider", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400"
              >
                {biz.providers.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="appt-notes"
                className="text-xs font-semibold text-gray-500 block mb-1"
              >
                Special Notes
              </label>
              <textarea
                id="appt-notes"
                value={form.notes}
                onChange={(e) => setField("notes", e.target.value)}
                rows={2}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-sky-400 resize-none"
                placeholder="Any preferences or notes…"
              />
            </div>

            <button
              type="button"
              onClick={handleBook}
              disabled={loading || !form.clientName.trim()}
              className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {loading ? "Generating messages…" : "Book Appointment →"}
            </button>
          </div>
        </div>

        {/* Messages output */}
        <div className="space-y-4">
          {!messages && !loading && (
            <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center">
              <div className="text-3xl mb-3">📱</div>
              <p className="text-gray-400 text-sm">
                Fill out the form and book to see AI-generated messages
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm text-center">
              <div className="text-3xl animate-pulse mb-3">🤖</div>
              <p className="text-sm font-semibold text-gray-700">Generating your messages…</p>
              <div className="mt-4 space-y-2">
                {SEND_TIMES.map((t) => (
                  <div key={t.key} className="h-12 bg-gray-100 rounded-xl animate-pulse" />
                ))}
              </div>
            </div>
          )}

          {messages &&
            !loading &&
            SEND_TIMES.map((t) => {
              const text = messages[t.key as keyof AppointmentMessages];
              const charCount = text.length;
              return (
                <div
                  key={t.key}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{t.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{t.label}</p>
                        <p className="text-xs text-gray-400">{t.timing}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium ${charCount > 160 ? "text-amber-600" : "text-gray-400"}`}
                    >
                      {charCount} chars
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-3">
                    {text}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyMsg(t.key, text)}
                    className="mt-3 w-full text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-600 py-2 rounded-lg transition-colors"
                  >
                    {copiedKey === t.key ? "✓ Copied!" : "Copy Message"}
                  </button>
                </div>
              );
            })}

          {/* Selling points */}
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["📱", "Confirmation sent immediately"],
                ["⏰", "Reminders cut no-shows by 30%"],
                ["⭐", "Follow-ups that ask for reviews"],
                ["💬", "Works via SMS, email, or both"],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-2 text-xs text-sky-700">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 bg-gray-900 rounded-2xl p-6 text-center">
        <p className="text-white font-semibold mb-1">
          Set this up for your business in under an hour
        </p>
        <p className="text-gray-400 text-sm mb-4">Works with your existing booking software</p>
        <button
          type="button"
          className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Automate My Appointments →
        </button>
      </div>
    </div>
  );
}
