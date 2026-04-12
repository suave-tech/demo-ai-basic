"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { LoadingState } from "@/components/molecules/LoadingState";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { FileUpload } from "@/components/ui/FileUpload";
import { StepIndicator } from "@/components/ui/StepIndicator";
import {
  type EligibilityResult,
  generateIntakePDF,
  type ProspectData,
  parseIntakeForm,
  runEligibilityCheck,
} from "@/lib/mockAI";

const STEPS = [
  { label: "Upload" },
  { label: "Parsing" },
  { label: "Eligibility" },
  { label: "PDF Ready" },
  { label: "Complete" },
];

type Step = 0 | 1 | 2 | 3 | 4;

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
      <span>{ok ? "\u2713" : "\u2717"}</span> {label}
    </div>
  );
}

export default function SeniorLivingDemo() {
  const [step, setStep] = useState<Step>(0);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [prospect, setProspect] = useState<ProspectData | null>(null);
  const [eligibility, setEligibility] = useState<EligibilityResult | null>(null);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [crmUpdated, setCrmUpdated] = useState(false);

  async function handleProcess() {
    if (!file) return;
    setLoading(true);
    setStep(1);
    const data = await parseIntakeForm(file);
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
    setLoading(false);
  }

  function reset() {
    setStep(0);
    setFile(null);
    setProspect(null);
    setEligibility(null);
    setPdfName(null);
    setCrmUpdated(false);
  }

  const statusColors: Record<string, string> = {
    approved: "bg-green-100 text-green-800 border-green-200",
    rejected: "bg-red-100 text-red-800 border-red-200",
    waitlisted: "bg-yellow-100 text-yellow-800 border-yellow-200",
  };

  return (
    <DemoLayout
      demoNumber={1}
      title="Senior Living Intake"
      subtitle="Upload a prospect file \u2014 AI handles the rest"
      maxWidth="sm"
    >
      <StepIndicator steps={STEPS} current={step} />

      {/* Step 0 — Upload */}
      {step === 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-lg font-semibold mb-2">Upload Prospect File</h2>
          <p className="text-sm text-gray-500 mb-6">
            Upload the prospect&apos;s intake form. AI will extract all fields, run eligibility
            checks, and generate an intake packet automatically.
          </p>
          <FileUpload
            label="Drop intake form PDF here"
            hint="PDF \u00B7 Max 20MB"
            onFile={setFile}
          />
          {file && (
            <Button fullWidth className="mt-6" size="lg" onClick={handleProcess}>
              Process with AI &rarr;
            </Button>
          )}
        </div>
      )}

      {/* Step 1 — Parsing */}
      {step === 1 && (
        <LoadingState
          title="AI is reading the intake form\u2026"
          subtitle="Extracting name, contact info, care level, income data"
        />
      )}

      {/* Step 2+ — Results */}
      {step >= 2 && prospect && (
        <div className="space-y-4">
          {/* Extracted fields */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-500 font-bold text-lg">&check;</span>
              <h2 className="font-semibold text-gray-900">Fields Extracted from PDF</h2>
              <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                AI Parsed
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
                  label={`Income check \u00B7 $${prospect.monthlyIncome.toLocaleString()}/mo vs $2,500 threshold`}
                />
                <EligibilityBadge
                  ok={eligibility.availabilityCheck}
                  label="Bed availability \u00B7 Confirmed"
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
                <Button size="sm" className="ml-auto">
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
                        {pdfName || "\u2014"}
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
