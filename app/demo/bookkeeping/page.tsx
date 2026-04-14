"use client";
import { useState } from "react";
import { LoadingState } from "@/components/molecules/LoadingState";
import { SellingPointsGrid } from "@/components/organisms/SellingPointsGrid";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { CATEGORY_COLORS, SAMPLES } from "@/lib/config/bookkeeping";
import { useStreamedText } from "@/lib/hooks/useStreamedText";
import { logToSheet } from "@/lib/logToSheet";
import { type BookkeepingResult, processBookkeeping } from "@/lib/mockAI";
import { groupBySum } from "@/lib/utils/aggregation";
import { formatUSD } from "@/lib/utils/format";

export default function BookkeepingDemo() {
  const [loading, setLoading] = useState(false);
  const [activeSample, setActiveSample] = useState<string | null>(null);
  const [result, setResult] = useState<BookkeepingResult | null>(null);

  async function handleSample(key: "receipts" | "bank" | "invoice") {
    setLoading(true);
    setActiveSample(key);
    setResult(null);
    const data = await processBookkeeping(key);
    setResult(data);
    const total = data.transactions.reduce((s, t) => s + t.amount, 0);
    const flagged = data.transactions.filter((t) => t.flagged).length;
    logToSheet("Bookkeeping", [
      new Date().toISOString(),
      key,
      String(data.transactions.length),
      formatUSD(total),
      String(flagged),
      data.summary.slice(0, 200),
    ]);
    setLoading(false);
  }

  const { displayText: streamedSummary, isStreaming: summaryStreaming } = useStreamedText(
    result?.summary ?? null
  );
  const totals = result ? groupBySum(result.transactions, "category", "amount") : {};
  const grandTotal = result ? result.transactions.reduce((s, t) => s + t.amount, 0) : 0;
  const flagCount = result ? result.transactions.filter((t) => t.flagged).length : 0;

  return (
    <DemoLayout
      title="Smart Bookkeeping Assistant"
      subtitle="Stop doing bookkeeping by hand"
      maxWidth="lg"
    >
      {/* Sample loader */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">
          Choose a Sample PDF to Upload
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SAMPLES.map((s) => (
            <button
              type="button"
              key={s.key}
              onClick={() => handleSample(s.key)}
              disabled={loading}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                activeSample === s.key
                  ? "border-brand-300 bg-brand-50"
                  : "border-gray-200 hover:border-gray-300"
              } disabled:opacity-60`}
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-sm font-semibold text-gray-800">{s.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-brand-500">
                <span>&#x1F4C4;</span>
                <span className="truncate">{s.fileName}</span>
                <span className="text-gray-400 flex-shrink-0">{s.fileSize}</span>
              </div>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 text-center">
          Click a sample to upload and parse it instantly. No real data is stored.
        </p>
      </div>

      {loading && (
        <div className="mb-6">
          <LoadingState
            title="Analyzing your documents…"
            subtitle="Extracting transactions, categorizing expenses, flagging anomalies"
          />
        </div>
      )}

      {result && !loading && (
        <div className="space-y-5">
          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "Total Spend",
                value: formatUSD(grandTotal),
                color: "text-brand-500",
              },
              {
                label: "Transactions",
                value: result.transactions.length.toString(),
                color: "text-gray-800",
              },
              {
                label: "Flagged Items",
                value: flagCount.toString(),
                color: flagCount > 0 ? "text-red-600" : "text-gray-400",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm text-center"
              >
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Category breakdown */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">
              Spend by Category
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(totals)
                .sort(([, a], [, b]) => b - a)
                .map(([cat, total]) => (
                  <div
                    key={cat}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl ${CATEGORY_COLORS[cat] ?? "bg-gray-100 text-gray-600"}`}
                  >
                    <span className="text-xs font-semibold">{cat}</span>
                    <span className="text-xs font-bold">{formatUSD(total)}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Transaction table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Extracted Transactions</h2>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                AI Parsed
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Date", "Vendor", "Amount", "Category", "Notes", "Flag"].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.transactions.map((t) => (
                    <tr
                      key={t.id}
                      className={`border-b border-gray-50 ${t.flagged ? "bg-red-50" : ""}`}
                    >
                      <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">
                        {t.date}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">{t.vendor}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                        {formatUSD(t.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORY_COLORS[t.category]}`}
                        >
                          {t.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{t.notes}</td>
                      <td className="px-4 py-3">
                        {t.flagged && (
                          <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                            &marker; Review
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Summary */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">&#x1F916;</span>
              <h2 className="font-semibold text-gray-900">AI Summary</h2>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {streamedSummary}
              {summaryStreaming && (
                <span className="inline-block w-1.5 h-4 bg-brand-400 ml-0.5 animate-pulse" />
              )}
            </p>
          </div>

          <SellingPointsGrid
            points={[
              ["⏱️", "Processes a month of receipts in under 30 seconds"],
              ["🏷️", "Automatically categorizes expenses for tax time"],
              ["🚩", "Flags duplicates and anomalies before they become problems"],
              ["🔗", "Connects to QuickBooks, FreshBooks, and Wave"],
            ]}
          />
        </div>
      )}
    </DemoLayout>
  );
}
