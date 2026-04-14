"use client";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { LoadingState } from "@/components/molecules/LoadingState";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { FileUpload } from "@/components/ui/FileUpload";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { US_STATES } from "@/lib/constants/locations";
import { downloadBlob, generateTaxSummaryPDF } from "@/lib/generatePDF";
import { logToSheet } from "@/lib/logToSheet";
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
import { formatCurrency } from "@/lib/utils/format";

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
          {active ? "✓" : "—"} {label}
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
    setLoading(true);
    setStep(1);
    const w2 = await parseW2(w2File ?? new File([], "sample.pdf"));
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
    // biome-ignore lint/style/noNonNullAssertion: w2Data is guaranteed set at this step
    const w2 = w2Data!;
    const flags = await determineSchedules(w2, brokerage, deductions);
    setSchedules(flags);
    setStep(4);
    logToSheet("Tax Filing", [
      new Date().toISOString(),
      w2.employerName,
      formatCurrency(w2.wages),
      formatCurrency(w2.federalWithheld),
      flags.scheduleA ? "Yes" : "No",
      flags.scheduleB ? "Yes" : "No",
      flags.scheduleD ? "Yes" : "No",
      selectedState,
    ]);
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
      title="W-2 Tax Filing"
      subtitle="Upload your documents — AI populates your return"
      maxWidth="sm"
    >
      <StepIndicator steps={STEPS} current={step} />

      {/* Step 0 — Upload W-2 */}
      {step === 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-lg font-semibold mb-2">Upload Your W-2</h2>
          <p className="text-sm text-gray-500 mb-6">
            Choose a sample W-2 below to see AI extract all fields and populate Form 1040
            automatically.
          </p>
          <div className="space-y-3 mb-6">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Sample Documents
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: "W-2 Wage Statement",
                  fileName: "acme-corp-w2-2025.pdf",
                  fileSize: "94 KB",
                  icon: "📄",
                  desc: "Acme Corp · $92,400 wages",
                },
                {
                  label: "1099-NEC Contractor",
                  fileName: "freelance-1099-nec-2025.pdf",
                  fileSize: "67 KB",
                  icon: "📋",
                  desc: "Freelance income · $92,400",
                },
              ].map((sample) => (
                <button
                  type="button"
                  key={sample.fileName}
                  onClick={handleUploadW2}
                  disabled={loading}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-brand-300 hover:bg-brand-50 text-left transition-all disabled:opacity-60"
                >
                  <div className="text-2xl mb-2">{sample.icon}</div>
                  <div className="text-sm font-semibold text-gray-800">{sample.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{sample.desc}</div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-brand-500">
                    <span>&#x1F4C4;</span>
                    <span className="truncate">{sample.fileName}</span>
                    <span className="text-gray-400 flex-shrink-0">{sample.fileSize}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-400 text-center mb-3">Or upload your own</p>
            <FileUpload
              label="Drop W-2 PDF here"
              hint="PDF from your employer · Max 20MB"
              onFile={setW2File}
            />
            {w2File && (
              <Button fullWidth className="mt-4" size="lg" onClick={handleUploadW2}>
                Extract &amp; Populate 1040 &rarr;
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Step 1 — Parsing */}
      {step === 1 && loading && (
        <LoadingState
          title="AI is reading your W-2…"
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
              <Field
                label="Box 1 · Wages"
                value={formatCurrency(w2Data.wages)}
                source="W-2 Box 1"
              />
              <Field
                label="Box 2 · Fed Withheld"
                value={formatCurrency(w2Data.federalWithheld)}
                source="W-2 Box 2"
              />
              <Field
                label="Box 4 · SS Withheld"
                value={formatCurrency(w2Data.socialSecurityWithheld)}
                source="W-2 Box 4"
              />
              <Field
                label="Box 6 · Medicare"
                value={formatCurrency(w2Data.medicareWithheld)}
                source="W-2 Box 6"
              />
              <Field
                label="Box 16 · State Wages"
                value={formatCurrency(w2Data.stateWages)}
                source="W-2 Box 16"
              />
              <Field
                label="Box 17 · State Withheld"
                value={formatCurrency(w2Data.stateWithheld)}
                source="W-2 Box 17"
              />
            </div>
          </div>

          {/* 1040 summary */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-semibold mb-4">Form 1040 &mdash; Auto-Populated</h2>
            <div className="space-y-2 text-sm">
              {[
                { label: "Wages (Line 1a)", value: formatCurrency(form1040.wages) },
                {
                  label: "Standard Deduction",
                  value: `-${formatCurrency(form1040.standardDeduction)}`,
                },
                {
                  label: "Taxable Income (Line 15)",
                  value: formatCurrency(form1040.taxableIncome),
                },
                { label: "Estimated Tax", value: formatCurrency(form1040.estimatedTax) },
                {
                  label: "Federal Tax Withheld",
                  value: `-${formatCurrency(form1040.totalWithheld)}`,
                },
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
                <span className="font-mono">{formatCurrency(Math.abs(form1040.refundOrOwed))}</span>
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
                Did you have any investment accounts last year? Use the sample below or upload your
                own brokerage tax statement.
              </p>
              <button
                type="button"
                onClick={() =>
                  setBrokerageFile(
                    new File(["sample"], "robinhood-1099-2025.pdf", { type: "application/pdf" })
                  )
                }
                className={`w-full p-3 rounded-xl border-2 text-left transition-all mb-3 ${
                  brokerageFile
                    ? "border-brand-300 bg-brand-50"
                    : "border-gray-200 hover:border-brand-300 hover:bg-brand-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">&#x1F4C8;</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-800">Sample Brokerage 1099</div>
                    <div className="text-xs text-gray-500">
                      Robinhood &middot; Dividends, interest &amp; capital gains
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-brand-500 flex-shrink-0">
                    <span>&#x1F4C4;</span>
                    <span>robinhood-1099-2025.pdf</span>
                  </div>
                </div>
              </button>
              <p className="text-xs text-gray-400 text-center mb-3">Or upload your own</p>
              <FileUpload
                label="Drop brokerage statement here (optional)"
                hint="Robinhood, Fidelity, Schwab, etc. · PDF"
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
                  {loading ? "Processing…" : "Generate Return Package →"}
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
                      value={formatCurrency(brokerageData.totalDividends)}
                      source="1099-DIV Box 1a"
                    />
                    <Field
                      label="Qualified Dividends"
                      value={formatCurrency(brokerageData.qualifiedDividends)}
                      source="1099-DIV Box 1b"
                    />
                    <Field
                      label="Interest Income"
                      value={formatCurrency(brokerageData.totalInterest)}
                      source="1099-INT Box 1"
                    />
                    <Field
                      label="Net Gain / Loss"
                      value={formatCurrency(brokerageData.netGainLoss)}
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
                    label="Schedule A — Itemized Deductions"
                    detail={
                      schedules.scheduleAData
                        ? `Itemized total: ${formatCurrency(schedules.scheduleAData.totalItemized)} vs standard ${formatCurrency(schedules.scheduleAData.standardDeduction)}`
                        : "Standard deduction applies — Schedule A not required"
                    }
                  />
                  <ScheduleBadge
                    active={schedules.scheduleB}
                    label="Schedule B — Interest & Dividend Income"
                    detail={
                      schedules.scheduleBData
                        ? `Dividends: ${formatCurrency(schedules.scheduleBData.dividends)} · Interest: ${formatCurrency(schedules.scheduleBData.interest)} (exceeds $1,500 threshold)`
                        : "Total dividend + interest income under $1,500 — Schedule B not required"
                    }
                  />
                  <ScheduleBadge
                    active={schedules.scheduleD}
                    label="Schedule D — Capital Gains & Losses"
                    detail={
                      schedules.scheduleDData
                        ? `Short-term: ${formatCurrency(schedules.scheduleDData.shortTerm)} · Long-term: ${formatCurrency(schedules.scheduleDData.longTerm)} · Net: ${formatCurrency(schedules.scheduleDData.net)}`
                        : "No securities sold — Schedule D not required"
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
                  <strong>{formatCurrency(w2Data.stateWages)}</strong> &middot; State withheld:{" "}
                  <strong>{formatCurrency(w2Data.stateWithheld)}</strong>
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h2 className="font-semibold mb-3">Export Package</h2>
                <div className="space-y-2 mb-4">
                  {[
                    {
                      icon: "📊",
                      label: "ProSeries Import File",
                      detail: "CSV · All 1040 fields mapped",
                      filename: "proseries-import.csv",
                    },
                    {
                      icon: "📄",
                      label: "Form 1040 (filled PDF)",
                      detail: "Federal return, all schedules attached",
                      filename: "form-1040-return.pdf",
                    },
                    {
                      icon: "📋",
                      label: "State Return PDF",
                      detail: `${selectedState} · Pre-populated`,
                      filename: `state-return-${selectedState}.pdf`,
                    },
                    {
                      icon: "📝",
                      label: "AI Extraction Log",
                      detail: "All fields, sources, confidence scores",
                      filename: "extraction-log.pdf",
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
                      <Button
                        size="sm"
                        onClick={() => {
                          if (w2Data && form1040) {
                            const blob = generateTaxSummaryPDF(
                              w2Data,
                              form1040,
                              schedules,
                              selectedState
                            );
                            downloadBlob(blob, item.filename);
                          }
                        }}
                      >
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button
                    fullWidth
                    size="lg"
                    onClick={() => {
                      if (w2Data && form1040) {
                        const blob = generateTaxSummaryPDF(
                          w2Data,
                          form1040,
                          schedules,
                          selectedState
                        );
                        downloadBlob(blob, "tax-return-complete.pdf");
                      }
                    }}
                  >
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
