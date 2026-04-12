"use client";
import Link from "next/link";
import { useState } from "react";
import { type BookkeepingResult, processBookkeeping, type Transaction } from "@/lib/mockAI";

const SAMPLES = [
  { key: "receipts" as const, label: "Restaurant Receipts", icon: "🧾", desc: "3 supply receipts" },
  { key: "bank" as const, label: "Bank Statement", icon: "🏦", desc: "20-row export" },
  { key: "invoice" as const, label: "Contractor Invoice", icon: "📋", desc: "Labor + materials" },
];

const CATEGORY_COLORS: Record<string, string> = {
  Supplies: "bg-blue-100 text-blue-700",
  Labor: "bg-purple-100 text-purple-700",
  Rent: "bg-orange-100 text-orange-700",
  Utilities: "bg-yellow-100 text-yellow-700",
  Software: "bg-cyan-100 text-cyan-700",
  Marketing: "bg-pink-100 text-pink-700",
  Meals: "bg-lime-100 text-lime-700",
  Travel: "bg-indigo-100 text-indigo-700",
  Other: "bg-gray-100 text-gray-600",
};

function categoryTotals(transactions: Transaction[]): Record<string, number> {
  return transactions.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount;
    return acc;
  }, {});
}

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
    setLoading(false);
  }

  const totals = result ? categoryTotals(result.transactions) : {};
  const grandTotal = result ? result.transactions.reduce((s, t) => s + t.amount, 0) : 0;
  const flagCount = result ? result.transactions.filter((t) => t.flagged).length : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-emerald-600 hover:underline mb-6 block">
        ← Back to demos
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
          Demo 3
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Smart Bookkeeping Assistant</h1>
        <p className="text-gray-500 text-sm mt-1">Stop doing bookkeeping by hand</p>
      </div>

      {/* Sample loader */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">
          Load a Sample Document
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
                  ? "border-emerald-400 bg-emerald-50"
                  : "border-gray-200 hover:border-gray-300"
              } disabled:opacity-60`}
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-sm font-semibold text-gray-800">{s.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3 text-center">
          This demo does not retain your financial data.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm text-center mb-6">
          <div className="text-4xl mb-4 animate-pulse">🤖</div>
          <h2 className="text-lg font-semibold text-gray-900">Analyzing your documents…</h2>
          <p className="text-sm text-gray-400 mt-2">
            Extracting transactions, categorizing expenses, flagging anomalies
          </p>
          <div className="mt-6 h-2 bg-gray-100 rounded-full overflow-hidden max-w-xs mx-auto">
            <div className="h-2 bg-emerald-500 rounded-full animate-pulse w-2/3" />
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-5">
          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "Total Spend",
                value: `$${grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                color: "text-emerald-600",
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
                    <span className="text-xs font-bold">
                      $
                      {total.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Transaction table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Extracted Transactions</h2>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">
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
                        $
                        {t.amount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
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
                            ⚑ Review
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
              <span className="text-lg">🤖</span>
              <h2 className="font-semibold text-gray-900">AI Summary</h2>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{result.summary}</p>
          </div>

          {/* Selling points */}
          <div className="grid grid-cols-2 gap-3">
            {[
              ["⏱️", "Processes a month of receipts in under 30 seconds"],
              ["🏷️", "Automatically categorizes expenses for tax time"],
              ["🚩", "Flags duplicates and anomalies before they become problems"],
              ["🔗", "Connects to QuickBooks, FreshBooks, and Wave"],
            ].map(([icon, text]) => (
              <div
                key={text}
                className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start gap-3"
              >
                <span className="text-lg">{icon}</span>
                <span className="text-sm text-emerald-800">{text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 bg-gray-900 rounded-2xl p-6 text-center">
        <p className="text-white font-semibold mb-1">
          Want this running automatically for your business?
        </p>
        <p className="text-gray-400 text-sm mb-4">
          We connect to your bank, POS, and accounting software
        </p>
        <button
          type="button"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Book a Free Demo →
        </button>
      </div>
    </div>
  );
}
