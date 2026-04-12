"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { BusinessSwitcher } from "@/components/molecules/BusinessSwitcher";
import { LoadingState } from "@/components/molecules/LoadingState";
import { CtaSection } from "@/components/organisms/CtaSection";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { type AppointmentMessages, generateAppointmentMessages } from "@/lib/mockAI";

const BUSINESS_CONFIGS = {
  salon: {
    label: "Hair Salon",
    icon: "\uD83D\uDC87",
    name: "Glow & Go Salon",
    services: ["Haircut & Style", "Color", "Balayage", "Blowout", "Keratin Treatment"],
    providers: ["Jamie", "Alex", "Morgan"],
  },
  chiro: {
    label: "Chiro / PT",
    icon: "\uD83E\uDDB4",
    name: "Peak Spine & Wellness",
    services: ["New Patient Exam", "Adjustment", "Sports Rehab", "Deep Tissue Massage"],
    providers: ["Dr. Patel", "Dr. Chen"],
  },
  trainer: {
    label: "Personal Trainer",
    icon: "\uD83D\uDCAA",
    name: "Iron & Motion Fitness",
    services: ["1-on-1 Training Session", "Nutrition Consult", "Fitness Assessment", "Group Class"],
    providers: ["Marcus", "Jenna"],
  },
  contractor: {
    label: "Home Service",
    icon: "\uD83D\uDD27",
    name: "Reliable Home Services",
    services: ["HVAC Inspection", "Plumbing Repair", "Electrical Walkthrough", "Free Estimate"],
    providers: ["Mike", "Dave"],
  },
};

type BizKey = keyof typeof BUSINESS_CONFIGS;

const SEND_TIMES = [
  { key: "confirmation", label: "Confirmation", timing: "Sent immediately", icon: "\u2705" },
  { key: "reminder", label: "Reminder", timing: "Sent 24 hrs before", icon: "\uD83D\uDD14" },
  { key: "follow_up", label: "Follow-Up", timing: "Sent 2 hrs after", icon: "\u2B50" },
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

  function switchBiz(key: string) {
    const k = key as BizKey;
    setBizKey(k);
    const cfg = BUSINESS_CONFIGS[k];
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

  const bizOptions = (Object.keys(BUSINESS_CONFIGS) as BizKey[]).map((key) => ({
    key,
    label: BUSINESS_CONFIGS[key].label,
    icon: BUSINESS_CONFIGS[key].icon,
  }));

  return (
    <DemoLayout
      demoNumber={5}
      title="Smart Appointment Booking & Follow-Up"
      subtitle="Automatic confirmations, reminders, and reviews \u2014 hands-free"
      maxWidth="lg"
    >
      <BusinessSwitcher options={bizOptions} activeKey={bizKey} onSelect={switchBiz} />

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
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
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
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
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
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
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
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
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
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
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
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300 resize-none"
                placeholder="Any preferences or notes\u2026"
              />
            </div>
            <Button
              fullWidth
              size="lg"
              onClick={handleBook}
              disabled={loading || !form.clientName.trim()}
            >
              {loading ? "Generating messages\u2026" : "Book Appointment \u2192"}
            </Button>
          </div>
        </div>

        {/* Messages output */}
        <div className="space-y-4">
          {!messages && !loading && (
            <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center">
              <div className="text-3xl mb-3">&#x1F4F1;</div>
              <p className="text-gray-400 text-sm">
                Fill out the form and book to see AI-generated messages
              </p>
            </div>
          )}

          {loading && <LoadingState title="Generating your messages\u2026" />}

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
                    {copiedKey === t.key ? "\u2713 Copied!" : "Copy Message"}
                  </button>
                </div>
              );
            })}

          {/* Selling points */}
          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["\uD83D\uDCF1", "Confirmation sent immediately"],
                ["\u23F0", "Reminders cut no-shows by 30%"],
                ["\u2B50", "Follow-ups that ask for reviews"],
                ["\uD83D\uDCAC", "Works via SMS, email, or both"],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-2 text-xs text-brand-700">
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CtaSection
        title="Set this up for your business in under an hour"
        subtitle="Works with your existing booking software"
        buttonText="Automate My Appointments \u2192"
      />
    </DemoLayout>
  );
}
