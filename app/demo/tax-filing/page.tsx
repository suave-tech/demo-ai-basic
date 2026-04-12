"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { LoadingState } from "@/components/molecules/LoadingState";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { FileUpload } from "@/components/ui/FileUpload";
import { StepIndicator } from "@/components/ui/StepIndicator";
import {
  type BrokerageData,
  determineSchedules,
  type Form1040,
  parseBrokerage,
  parseW2,
  populate1040,
  type ScheduleFlags,
  type W2Data,
} from "@/lib/mockAI";

const STEPS = [
  { label: "Upload W-2" },
  { label: "1040 Populated" },
  { label: "Deductions" },
  { label: "Investments" },
  { label: "Review" },
];

type Step = 0 | 1 | 2 | 3 | 4;

function Field({ label, value, source }: { label: string; value: string; source?: string }) {
  return (
    <div className="bg-brand-50 rounded-lg p-3">
      <p className="text-xs text-brand-500 font-semibold uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium text-gray-800 mt-0.5">{value}</p>
      {source && <p className="text-xs text-gray-400 mt-0.5">Source: {source}</p>}
    </div>
  );
}

function ScheduleBadge({
  active,
  label,
  detail,
}: {
  active: boolean;
  label: string;
  detail: string;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${active ? "border-brand-300 bg-brand-50" : "border-gray-200 bg-gray-50 opacity-50"}`}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-sm font-bold ${active ? "text-brand-700" : "text-gray-400"}`}>
          {active ? "\u2713" : "\u2014"} {label}
        </span>
        {active && (
          <span className="text-xs bg-brand-200 text-brand-700 px-2 py-0.5 rounded-full font-semibold">
            Generated
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500">{detail}</p>
    </div>
  );
}

function currency(n: number) {
  return n < 0
    ? `-$${Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
    : `$${n.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
}

const US_STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
];

export default function TaxFilingDemo() {
  const [step, setStep] = useState<Step>(0);
  const [w2File, setW2File] = useState<File | null>(null);
  const [brokerageFile, setBrokerageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [w2Data, setW2Data] = useState<W2Data | null>(null);
  const [form1040, setForm1040] = useState<Form1040 | null>(null);
  const [deductions, setDeductions] = useState({
    mortgage: 0,
    donations: 0,
    salt: 0,
    studentLoan: 0,
  });
  const [brokerageData, setBrokerageData] = useState<BrokerageData | null>(null);
  const [schedules, setSchedules] = useState<ScheduleFlags | null>(null);
  const [selectedState, setSelectedState] = useState("CO");

  async function handleUploadW2() {
    if (!w2File) return;
    setLoading(true);
    setStep(1);
    const w2 = await parseW2(w2File);
    setW2Data(w2);
    const f1040 = await populate1040(w2);
    setForm1040(f1040);
    setLoading(false);
  }

  async function handleBrokerage() {
    setLoading(true);
    let brokerage: BrokerageData | null = null;
    if (brokerageFile) {
      brokerage = await parseBrokerage(brokerageFile);
      setBrokerageData(brokerage);
    }
    const flags = await determineSchedules(w2Data!, brokerage, deductions);
    setSchedules(flags);
    setStep(4);
    setLoading(false);
  }

  function reset() {
    setStep(0);
    setW2File(null);
    setBrokerageFile(null);
    setW2Data(null);
    setForm1040(null);
    setBrokerageData(null);
    setSchedules(null);
    setDeductions({ mortgage: 0, donations: 0, salt: 0, studentLoan: 0 });
  }

  return (
    <DemoLayout
      demoNumber={2}
      title="W-2 Tax Filing"
      subtitle="Upload your documents \u2014 AI populates your return"
      maxWidth="sm"
    >
      <StepIndicator steps={STEPS} current={step} />

      {/* Step 0 — Upload W-2 */}
      {step === 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-lg font-semibold mb-2">Upload Your W-2</h2>
          <p className="text-sm text-gray-500 mb-6">
            Your employer&apos;s W-2 PDF (received by Jan 31). AI will extract all fields and
            populate Form 1040 automatically.
          </p>
          <FileUpload
            label="Drop W-2 PDF here"
            hint="PDF from your employer \u00B7 Max 20MB"
            onFile={setW2File}
          />
          {w2File && (
            <Button fullWidth className="mt-6" size="lg" onClick={handleUploadW2}>
              Extract &amp; Populate 1040 &rarr;
            </Button>
          )}
        </div>
      )}

      {/* Step 1 — Parsing */}
      {step === 1 && loading && (
        <LoadingState
          title="AI is reading your W-2\u2026"
          subtitle="Extracting wages, withholdings, employer info"
        />
      )}

      {/* Step 1+ — Results */}
      {step >= 1 && !loading && w2Data && form1040 && (
        <div className="space-y-4">
          {/* W2 fields */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-500 font-bold">&check;</span>
              <h2 className="font-semibold">W-2 Data Extracted</h2>
              <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                AI Parsed
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Employer" value={w2Data.employerName} source="W-2 Header" />
              <Field label="EIN" value={w2Data.employerEIN} source="W-2 Header" />
              <Field label="Box 1 \u00B7 Wages" value={currency(w2Data.wages)} source="W-2 Box 1" />
              <Field
                label="Box 2 \u00B7 Fed Withheld"
                value={currency(w2Data.federalWithheld)}
                source="W-2 Box 2"
              />
              <Field
                label="Box 4 \u00B7 SS Withheld"
                value={currency(w2Data.socialSecurityWithheld)}
                source="W-2 Box 4"
              />
              <Field
                label="Box 6 \u00B7 Medicare"
                value={currency(w2Data.medicareWithheld)}
                source="W-2 Box 6"
              />
              <Field
                label="Box 16 \u00B7 State Wages"
                value={currency(w2Data.stateWages)}
                source="W-2 Box 16"
              />
              <Field
                label="Box 17 \u00B7 State Withheld"
                value={currency(w2Data.stateWithheld)}
                source="W-2 Box 17"
              />
            </div>
          </div>

          {/* 1040 summary */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-semibold mb-4">Form 1040 &mdash; Auto-Populated</h2>
            <div className="space-y-2 text-sm">
              {[
                { label: "Wages (Line 1a)", value: currency(form1040.wages) },
                { label: "Standard Deduction", value: `-${currency(form1040.standardDeduction)}` },
                { label: "Taxable Income (Line 15)", value: currency(form1040.taxableIncome) },
                { label: "Estimated Tax", value: currency(form1040.estimatedTax) },
                { label: "Federal Tax Withheld", value: `-${currency(form1040.totalWithheld)}` },
              ].map((row) => (
                <div key={row.label} className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">{row.label}</span>
                  <span className="font-mono font-medium">{row.value}</span>
                </div>
              ))}
              <div
                className={`flex justify-between py-3 rounded-lg px-3 font-bold ${form1040.refundOrOwed >= 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
              >
                <span>{form1040.refundOrOwed >= 0 ? "Estimated Refund" : "Amount Owed"}</span>
                <span className="font-mono">{currency(Math.abs(form1040.refundOrOwed))}</span>
              </div>
            </div>
            {step === 1 && (
              <Button fullWidth className="mt-6" size="lg" onClick={() => setStep(2)}>
                Next: Add Deductions &rarr;
              </Button>
            )}
          </div>

          {/* Step 2 — Deductions */}
          {step >= 2 && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="font-semibold mb-1">Deductions Checklist</h2>
              <p className="text-sm text-gray-500 mb-4">
                Enter any deductions. If your total exceeds ${(14600).toLocaleString()} (standard
                deduction), Schedule A will be generated.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { key: "mortgage", label: "Mortgage Interest" },
                  { key: "donations", label: "Charitable Donations" },
                  { key: "salt", label: "State & Local Taxes (max $10k)" },
                  { key: "studentLoan", label: "Student Loan Interest" },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label
                      htmlFor={`deduction-${key}`}
                      className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1"
                    >
                      {label}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                      <input
                        id={`deduction-${key}`}
                        type="number"
                        min="0"
                        className="w-full border border-gray-200 rounded-lg py-2 pl-7 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
                        value={deductions[key as keyof typeof deductions] || ""}
                        onChange={(e) =>
                          setDeductions((d) => ({ ...d, [key]: Number(e.target.value) }))
                        }
                        placeholder="0"
                      />
                    </div>
                  </div>
                ))}
              </div>
              {step === 2 && (
                <Button fullWidth size="lg" onClick={() => setStep(3)}>
                  Next: Investment Accounts &rarr;
                </Button>
              )}
            </div>
          )}

          {/* Step 3 — Brokerage */}
          {step >= 3 && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="font-semibold mb-1">Investment Accounts</h2>
              <p className="text-sm text-gray-500 mb-4">
                Did you have any investment accounts last year? Upload your brokerage tax statement
                (e.g., Robinhood 1099).
              </p>
              <FileUpload
                label="Drop brokerage statement here (optional)"
                hint="Robinhood, Fidelity, Schwab, etc. \u00B7 PDF"
                onFile={setBrokerageFile}
              />
              <div className="mt-4">
                <label
                  htmlFor="state-residence"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1"
                >
                  State of Residence
                </label>
                <select
                  id="state-residence"
                  className="w-full border border-gray-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              {step === 3 && (
                <Button
                  fullWidth
                  className="mt-5"
                  size="lg"
                  onClick={handleBrokerage}
                  disabled={loading}
                >
                  {loading ? "Processing\u2026" : "Generate Return Package \u2192"}
                </Button>
              )}
            </div>
          )}

          {/* Step 4 — Schedules + Review */}
          {step === 4 && schedules && (
            <div className="space-y-4">
              {brokerageData && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-green-500 font-bold">&check;</span>
                    <h2 className="font-semibold">Brokerage Statement Extracted</h2>
                    <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      AI Parsed
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Total Dividends"
                      value={currency(brokerageData.totalDividends)}
                      source="1099-DIV Box 1a"
                    />
                    <Field
                      label="Qualified Dividends"
                      value={currency(brokerageData.qualifiedDividends)}
                      source="1099-DIV Box 1b"
                    />
                    <Field
                      label="Interest Income"
                      value={currency(brokerageData.totalInterest)}
                      source="1099-INT Box 1"
                    />
                    <Field
                      label="Net Gain / Loss"
                      value={currency(brokerageData.netGainLoss)}
                      source="1099-B Summary"
                    />
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h2 className="font-semibold mb-4">Schedules Generated</h2>
                <div className="grid grid-cols-1 gap-3">
                  <ScheduleBadge
                    active={schedules.scheduleA}
                    label="Schedule A \u2014 Itemized Deductions"
                    detail={
                      schedules.scheduleAData
                        ? `Itemized total: ${currency(schedules.scheduleAData.totalItemized)} vs standard ${currency(schedules.scheduleAData.standardDeduction)}`
                        : "Standard deduction applies \u2014 Schedule A not required"
                    }
                  />
                  <ScheduleBadge
                    active={schedules.scheduleB}
                    label="Schedule B \u2014 Interest & Dividend Income"
                    detail={
                      schedules.scheduleBData
                        ? `Dividends: ${currency(schedules.scheduleBData.dividends)} \u00B7 Interest: ${currency(schedules.scheduleBData.interest)} (exceeds $1,500 threshold)`
                        : "Total dividend + interest income under $1,500 \u2014 Schedule B not required"
                    }
                  />
                  <ScheduleBadge
                    active={schedules.scheduleD}
                    label="Schedule D \u2014 Capital Gains & Losses"
                    detail={
                      schedules.scheduleDData
                        ? `Short-term: ${currency(schedules.scheduleDData.shortTerm)} \u00B7 Long-term: ${currency(schedules.scheduleDData.longTerm)} \u00B7 Net: ${currency(schedules.scheduleDData.net)}`
                        : "No securities sold \u2014 Schedule D not required"
                    }
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-green-500 font-bold">&check;</span>
                  <h2 className="font-semibold">State Return &mdash; {selectedState}</h2>
                </div>
                <p className="text-sm text-gray-500">
                  {selectedState === "CO"
                    ? "Colorado Form DR 0104 pre-populated. State income: "
                    : `${selectedState} state return pre-populated. State income: `}
                  <strong>{currency(w2Data.stateWages)}</strong> &middot; State withheld:{" "}
                  <strong>{currency(w2Data.stateWithheld)}</strong>
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h2 className="font-semibold mb-3">Export Package</h2>
                <div className="space-y-2 mb-4">
                  {[
                    {
                      icon: "\uD83D\uDCCA",
                      label: "ProSeries Import File",
                      detail: "CSV \u00B7 All 1040 fields mapped",
                    },
                    {
                      icon: "\uD83D\uDCC4",
                      label: "Form 1040 (filled PDF)",
                      detail: "Federal return, all schedules attached",
                    },
                    {
                      icon: "\uD83D\uDCCB",
                      label: "State Return PDF",
                      detail: `${selectedState} \u00B7 Pre-populated`,
                    },
                    {
                      icon: "\uD83D\uDCDD",
                      label: "AI Extraction Log",
                      detail: "All fields, sources, confidence scores",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-gray-400">{item.detail}</p>
                      </div>
                      <Button size="sm">Download</Button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button fullWidth size="lg">
                    &check; Approve &amp; Export All
                  </Button>
                  <Button variant="secondary" onClick={reset}>
                    Run Again
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </DemoLayout>
  );
}
