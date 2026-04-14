"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { BusinessSwitcher } from "@/components/molecules/BusinessSwitcher";
import { LoadingState } from "@/components/molecules/LoadingState";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { type AppointmentBizKey, BUSINESS_CONFIGS, SEND_TIMES } from "@/lib/config/appointments";
import { useCopyToClipboard } from "@/lib/hooks/useCopyToClipboard";
import { logToSheet } from "@/lib/logToSheet";
import { type AppointmentMessages, generateAppointmentMessages } from "@/lib/mockAI";

const ALL_TIMES = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

export default function AppointmentsDemo() {
  const [bizKey, setBizKey] = useState<AppointmentBizKey>("salon");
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
  const { copiedKey, copy } = useCopyToClipboard();
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(new Set());
  const [emailTo, setEmailTo] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const [emailSent, setEmailSent] = useState<string | null>(null);
  const [emailAvailable, setEmailAvailable] = useState(false);

  useEffect(() => {
    fetch("/api/send-message")
      .then((r) => r.json())
      .then((d) => setEmailAvailable(d.available === true))
      .catch(() => setEmailAvailable(false));
  }, []);

  async function handleSendEmail(messageText: string, messageType: string) {
    if (!emailTo.trim() || emailSending) return;
    setEmailSending(true);
    try {
      const res = await fetch("/api/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: emailTo,
          subject: `${biz.name} — ${messageType}`,
          body: messageText,
        }),
      });
      if (res.ok) setEmailSent(messageType);
    } catch {
      // silently fail
    }
    setEmailSending(false);
  }

  function slotKey(date: string, time: string, provider: string) {
    return `${date}|${time}|${provider}`;
  }

  const availableTimes = ALL_TIMES.filter(
    (t) => !bookedSlots.has(slotKey(form.date, t, form.provider))
  );

  function switchBiz(key: string) {
    const k = key as AppointmentBizKey;
    setBizKey(k);
    const cfg = BUSINESS_CONFIGS[k];
    setForm((f) => ({ ...f, service: cfg.services[0], provider: cfg.providers[0] }));
    setMessages(null);
    setBookedSlots(new Set());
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
    logToSheet("Appointments", [
      new Date().toISOString(),
      biz.name,
      form.clientName,
      form.service,
      form.date,
      form.time,
      form.provider,
    ]);
    const bookedKey = slotKey(form.date, form.time, form.provider);
    setBookedSlots((prev) => {
      const next = new Set(prev);
      next.add(bookedKey);
      return next;
    });
    const nextAvailable = ALL_TIMES.find(
      (t) => t !== form.time && !bookedSlots.has(slotKey(form.date, t, form.provider))
    );
    if (nextAvailable) {
      setForm((f) => ({ ...f, time: nextAvailable }));
    }
    setLoading(false);
  }

  const bizOptions = (Object.keys(BUSINESS_CONFIGS) as AppointmentBizKey[]).map((key) => ({
    key,
    label: BUSINESS_CONFIGS[key].label,
    icon: BUSINESS_CONFIGS[key].icon,
  }));

  return (
    <DemoLayout
      title="Smart Appointment Booking & Follow-Up"
      subtitle="Automatic confirmations, reminders, and reviews — hands-free"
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
                  {availableTimes.length > 0 ? (
                    availableTimes.map((t) => <option key={t}>{t}</option>)
                  ) : (
                    <option disabled>No slots available</option>
                  )}
                </select>
                {bookedSlots.size > 0 && availableTimes.length < ALL_TIMES.length && (
                  <p className="text-xs text-amber-600 mt-1">
                    {ALL_TIMES.length - availableTimes.length} slot
                    {ALL_TIMES.length - availableTimes.length > 1 ? "s" : ""} booked for this date
                    &amp; provider
                  </p>
                )}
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
                placeholder="Any preferences or notes…"
              />
            </div>
            <Button
              fullWidth
              size="lg"
              onClick={handleBook}
              disabled={loading || !form.clientName.trim()}
            >
              {loading ? "Generating messages…" : "Book Appointment →"}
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

          {loading && <LoadingState title="Generating your messages…" />}

          {messages && !loading && emailAvailable && (
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <label
                htmlFor="send-email"
                className="text-xs font-semibold text-gray-500 block mb-1"
              >
                Send messages to a real email
              </label>
              <input
                id="send-email"
                type="email"
                value={emailTo}
                onChange={(e) => {
                  setEmailTo(e.target.value);
                  setEmailSent(null);
                }}
                placeholder="audience@example.com"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
              />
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
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => copy(t.key, text)}
                      className="flex-1 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-600 py-2 rounded-lg transition-colors"
                    >
                      {copiedKey === t.key ? "✓ Copied!" : "Copy Message"}
                    </button>
                    {emailAvailable && (
                      <button
                        type="button"
                        onClick={() => handleSendEmail(text, t.label)}
                        disabled={emailSending || !emailTo.trim() || emailSent === t.label}
                        className="flex-1 text-xs font-medium bg-brand-400 hover:bg-brand-500 text-white py-2 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {emailSent === t.label
                          ? "✓ Sent!"
                          : emailSending
                            ? "Sending…"
                            : "Send Email"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

          {/* Selling points */}
          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["📱", "Confirmation sent immediately"],
                ["⏰", "Reminders cut no-shows by 30%"],
                ["⭐", "Follow-ups that ask for reviews"],
                ["💬", "Works via SMS, email, or both"],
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
    </DemoLayout>
  );
}
