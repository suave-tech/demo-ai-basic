"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { LoadingState } from "@/components/molecules/LoadingState";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { downloadBlob, generateIntakePDF as generatePDF } from "@/lib/generatePDF";
import { logToSheet } from "@/lib/logToSheet";
import {
  delay,
  type EligibilityResult,
  generateIntakePDF,
  type ProspectData,
  runEligibilityCheck,
} from "@/lib/mockAI";

const STEPS = [
  { label: "Apply" },
  { label: "Processing" },
  { label: "Eligibility" },
  { label: "PDF Ready" },
  { label: "Complete" },
];

type Step = 0 | 1 | 2 | 3 | 4;

const CARE_LEVELS = ["Independent Living", "Assisted Living", "Memory Care", "Skilled Nursing"];

const TIMELINES = ["Immediately", "Within 30 days", "1–3 months", "3–6 months", "Just exploring"];

const DEFAULT_FORM = {
  name: "Margaret Thornton",
  dob: "1942-03-15",
  email: "m.thornton@email.com",
  phone: "(303) 555-0182",
  careLevel: "Assisted Living",
  monthlyIncome: "4200",
  moveInTimeline: "Within 30 days",
  emergencyName: "James Thornton",
  emergencyRelation: "Son",
  emergencyPhone: "(303) 555-0199",
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-brand-50 rounded-lg p-3">
      <p className="text-xs text-brand-500 font-semibold uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium text-gray-800 mt-0.5">{value}</p>
    </div>
  );
}

function EligibilityBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
    >
      <span>{ok ? "✓" : "✗"}</span> {label}
    </div>
  );
}

export default function SeniorLivingDemo() {
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [loading, setLoading] = useState(false);
  const [prospect, setProspect] = useState<ProspectData | null>(null);
  const [eligibility, setEligibility] = useState<EligibilityResult | null>(null);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [crmUpdated, setCrmUpdated] = useState(false);

  function setField(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit() {
    setLoading(true);
    setStep(1);
    await delay(1600);
    const data: ProspectData = {
      name: form.name,
      dob: form.dob,
      email: form.email,
      phone: form.phone,
      careLevel: form.careLevel,
      monthlyIncome: Number(form.monthlyIncome) || 0,
      moveInTimeline: form.moveInTimeline,
      emergencyContact: `${form.emergencyName} (${form.emergencyRelation}) · ${form.emergencyPhone}`,
    };
    setProspect(data);
    setStep(2);
    const result = await runEligibilityCheck(data);
    setEligibility(result);
    if (result.status === "approved") {
      setStep(3);
      const pdf = await generateIntakePDF(data);
      setPdfName(pdf);
    }
    setStep(4);
    setCrmUpdated(true);
    logToSheet("Senior Living", [
      new Date().toISOString(),
      data.name,
      data.email,
      data.careLevel,
      `$${data.monthlyIncome}`,
      result.status,
      result.reason,
    ]);
    setLoading(false);
  }

  function reset() {
    setStep(0);
    setForm(DEFAULT_FORM);
    setProspect(null);
    setEligibility(null);
    setPdfName(null);
    setCrmUpdated(false);
  }

  const isFormValid =
    form.name.trim() && form.dob && form.email.trim() && form.phone.trim() && form.monthlyIncome;

  const statusColors: Record<string, string> = {
    approved: "bg-green-100 text-green-800 border-green-200",
    rejected: "bg-red-100 text-red-800 border-red-200",
    waitlisted: "bg-yellow-100 text-yellow-800 border-yellow-200",
  };

  return (
    <DemoLayout
      title="Senior Living Intake"
      subtitle="Fill out the application — AI handles the rest"
      maxWidth="sm"
    >
      <StepIndicator steps={STEPS} current={step} />

      {/* Step 0 — Application Form */}
      {step === 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-1">Prospect Application</h2>
          <p className="text-sm text-gray-500 mb-5">
            Fill out the form below. AI will run eligibility checks, generate an intake packet, and
            update the CRM automatically.
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="intake-name"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="intake-name"
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                />
              </div>
              <div>
                <label
                  htmlFor="intake-dob"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Date of Birth *
                </label>
                <input
                  id="intake-dob"
                  type="date"
                  value={form.dob}
                  onChange={(e) => setField("dob", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="intake-email"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Email *
                </label>
                <input
                  id="intake-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                />
              </div>
              <div>
                <label
                  htmlFor="intake-phone"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Phone *
                </label>
                <input
                  id="intake-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="intake-care"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Care Level Needed
                </label>
                <select
                  id="intake-care"
                  value={form.careLevel}
                  onChange={(e) => setField("careLevel", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                >
                  {CARE_LEVELS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="intake-income"
                  className="text-xs font-semibold text-gray-500 block mb-1"
                >
                  Monthly Income *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                  <input
                    id="intake-income"
                    type="number"
                    min="0"
                    value={form.monthlyIncome}
                    onChange={(e) => setField("monthlyIncome", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl py-2.5 pl-7 pr-3 text-sm focus:outline-none focus:border-brand-300"
                  />
                </div>
              </div>
            </div>
            <div>
              <label
                htmlFor="intake-timeline"
                className="text-xs font-semibold text-gray-500 block mb-1"
              >
                Move-in Timeline
              </label>
              <select
                id="intake-timeline"
                value={form.moveInTimeline}
                onChange={(e) => setField("moveInTimeline", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
              >
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Emergency Contact
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="intake-ec-name"
                    className="text-xs font-medium text-gray-500 block mb-1"
                  >
                    Name
                  </label>
                  <input
                    id="intake-ec-name"
                    value={form.emergencyName}
                    onChange={(e) => setField("emergencyName", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="intake-ec-relation"
                    className="text-xs font-medium text-gray-500 block mb-1"
                  >
                    Relation
                  </label>
                  <input
                    id="intake-ec-relation"
                    value={form.emergencyRelation}
                    onChange={(e) => setField("emergencyRelation", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="intake-ec-phone"
                    className="text-xs font-medium text-gray-500 block mb-1"
                  >
                    Phone
                  </label>
                  <input
                    id="intake-ec-phone"
                    type="tel"
                    value={form.emergencyPhone}
                    onChange={(e) => setField("emergencyPhone", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-300"
                  />
                </div>
              </div>
            </div>
            <Button fullWidth size="lg" onClick={handleSubmit} disabled={loading || !isFormValid}>
              Submit Application &rarr;
            </Button>
          </div>
        </div>
      )}

      {/* Step 1 — Processing */}
      {step === 1 && (
        <LoadingState
          title="AI is processing the application…"
          subtitle="Validating data, running eligibility checks, preparing intake packet"
        />
      )}

      {/* Step 2+ — Results */}
      {step >= 2 && prospect && (
        <div className="space-y-4">
          {/* Extracted fields */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-500 font-bold text-lg">&check;</span>
              <h2 className="font-semibold text-gray-900">Application Data Verified</h2>
              <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                AI Verified
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full Name" value={prospect.name} />
              <Field label="Date of Birth" value={prospect.dob} />
              <Field label="Email" value={prospect.email} />
              <Field label="Phone" value={prospect.phone} />
              <Field label="Care Level" value={prospect.careLevel} />
              <Field label="Monthly Income" value={`$${prospect.monthlyIncome.toLocaleString()}`} />
              <Field label="Move-in Timeline" value={prospect.moveInTimeline} />
              <Field label="Emergency Contact" value={prospect.emergencyContact} />
            </div>
          </div>

          {/* Eligibility */}
          {step >= 2 && eligibility && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="font-semibold mb-4">Eligibility Check</h2>
              <div className="space-y-2 mb-4">
                <EligibilityBadge
                  ok={eligibility.incomeCheck}
                  label={`Income check · $${prospect.monthlyIncome.toLocaleString()}/mo vs $2,500 threshold`}
                />
                <EligibilityBadge
                  ok={eligibility.availabilityCheck}
                  label="Bed availability · Confirmed"
                />
              </div>
              <div
                className={`border rounded-xl px-4 py-3 font-semibold text-sm ${statusColors[eligibility.status]}`}
              >
                Status: {eligibility.status.charAt(0).toUpperCase() + eligibility.status.slice(1)}{" "}
                &mdash; {eligibility.reason}
              </div>
            </div>
          )}

          {/* PDF */}
          {step >= 3 && pdfName && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">&#x1F4C4;</span>
                <div>
                  <h2 className="font-semibold text-gray-900">Intake PDF Generated</h2>
                  <p className="text-sm text-gray-500">{pdfName}</p>
                </div>
                <Button
                  size="sm"
                  className="ml-auto"
                  onClick={() => {
                    if (prospect && eligibility) {
                      const blob = generatePDF(prospect, eligibility);
                      downloadBlob(blob, pdfName ?? "intake.pdf");
                    }
                  }}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          )}

          {/* CRM Updated */}
          {step === 4 && crmUpdated && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="font-semibold mb-3">CRM Updated</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="bg-gray-50">
                      {["Name", "Email", "Care Level", "Status", "PDF Link", "Updated At"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-3 py-2 font-semibold text-gray-500 border-b border-gray-200"
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-green-50">
                      <td className="px-3 py-2 font-medium">{prospect.name}</td>
                      <td className="px-3 py-2">{prospect.email}</td>
                      <td className="px-3 py-2">{prospect.careLevel}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`px-2 py-0.5 rounded-full font-semibold ${eligibility?.status === "approved" ? "bg-green-100 text-green-700" : "bg-brand-100 text-brand-700"}`}
                        >
                          {eligibility?.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-brand-500 underline cursor-pointer">
                        {pdfName || "—"}
                      </td>
                      <td className="px-3 py-2 text-gray-400">{new Date().toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex gap-3">
                <div className="flex-1 bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-center">
                  <span className="text-green-600 font-semibold">&check; Status email queued</span>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Approval email ready to send to {prospect.email}
                  </p>
                </div>
                <Button variant="secondary" onClick={reset}>
                  Run Again
                </Button>
              </div>
            </div>
          )}

          {loading && step < 4 && (
            <div className="text-center py-4">
              <div className="text-sm text-gray-400 animate-pulse">Processing&hellip;</div>
            </div>
          )}
        </div>
      )}
    </DemoLayout>
  );
}
