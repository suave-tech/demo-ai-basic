"use client";
import Link from "next/link";
import { useState } from "react";
import {
  getInventoryResponse,
  INVENTORY_PRESETS,
  type InventoryAIResponse,
  type InventoryItem,
  inventoryStatus,
} from "@/lib/mockAI";

const BUSINESS_TYPES = [
  { key: "restaurant", label: "Restaurant", icon: "🍽️" },
  { key: "retail", label: "Retail Shop", icon: "👗" },
  { key: "salon", label: "Salon / Spa", icon: "💇" },
  { key: "contractor", label: "Contractor", icon: "🔧" },
];

const STATUS_STYLES = {
  ok: "bg-green-50 border-l-4 border-l-green-400",
  low: "bg-yellow-50 border-l-4 border-l-yellow-400",
  out: "bg-red-50 border-l-4 border-l-red-400",
};

const STATUS_BADGE = {
  ok: "bg-green-100 text-green-700",
  low: "bg-yellow-100 text-yellow-700",
  out: "bg-red-100 text-red-700",
};

const CHIPS = [
  "What do I need to order?",
  "Check my stock status",
  "Generate a purchase order",
  "What to prioritize before the weekend rush?",
];

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  purchaseOrder?: InventoryAIResponse["purchaseOrder"];
}

export default function InventoryDemo() {
  const [businessType, setBusinessType] = useState("restaurant");
  const preset = INVENTORY_PRESETS[businessType];
  const [items, setItems] = useState<InventoryItem[]>(preset.items);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  function switchBusiness(key: string) {
    setBusinessType(key);
    setItems(INVENTORY_PRESETS[key].items);
    setChat([]);
  }

  function updateQty(id: string, value: string) {
    const n = Number.parseInt(value, 10);
    if (!Number.isNaN(n) && n >= 0) {
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, current: n } : i)));
    }
  }

  async function sendMessage(text: string) {
    if (!text.trim() || aiLoading) return;
    const userMsg: ChatMessage = { id: Date.now(), role: "user", text };
    setChat((prev) => [...prev, userMsg]);
    setInput("");
    setAiLoading(true);
    const res = await getInventoryResponse(items, text);
    setChat((prev) => [
      ...prev,
      { id: Date.now() + 1, role: "assistant", text: res.text, purchaseOrder: res.purchaseOrder },
    ]);
    setAiLoading(false);
  }

  const outCount = items.filter((i) => inventoryStatus(i) === "out").length;
  const lowCount = items.filter((i) => inventoryStatus(i) === "low").length;

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="text-sm text-amber-600 hover:underline mb-6 block">
        ← Back to demos
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
          Demo 4
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Smart Inventory Assistant</h1>
        <p className="text-gray-500 text-sm mt-1">Never run out of stock again</p>
      </div>

      {/* Business type tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {BUSINESS_TYPES.map((bt) => (
          <button
            type="button"
            key={bt.key}
            onClick={() => switchBusiness(bt.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
              businessType === bt.key
                ? "border-amber-400 bg-amber-50 text-amber-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            <span>{bt.icon}</span>
            {bt.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Inventory table — 3 cols */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">
                  {INVENTORY_PRESETS[businessType].businessName}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Edit quantities inline — AI updates in real time
                </p>
              </div>
              <div className="flex gap-2">
                {outCount > 0 && (
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">
                    {outCount} out
                  </span>
                )}
                {lowCount > 0 && (
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">
                    {lowCount} low
                  </span>
                )}
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {items.map((item) => {
                const status = inventoryStatus(item);
                return (
                  <div key={item.id} className={`px-5 py-3 ${STATUS_STYLES[status]}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900 truncate">
                            {item.name}
                          </span>
                          <span
                            className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${STATUS_BADGE[status]}`}
                          >
                            {status === "ok" ? "✓ OK" : status === "low" ? "Low" : "Out"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Par: {item.par} {item.unit} · {item.supplier}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <input
                          type="number"
                          min="0"
                          value={item.current}
                          onChange={(e) => updateQty(item.id, e.target.value)}
                          className="w-16 text-center border border-gray-200 rounded-lg px-2 py-1 text-sm font-semibold focus:outline-none focus:border-amber-400"
                        />
                        <span className="text-xs text-gray-400">{item.unit}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Items", value: items.length, color: "text-gray-800" },
              { label: "Low Stock", value: lowCount, color: "text-yellow-600" },
              { label: "Out of Stock", value: outCount, color: "text-red-600" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm"
              >
                <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat panel — 2 cols */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col h-full">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">AI Assistant</h2>
              <p className="text-xs text-gray-500">Ask anything about your inventory</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px]">
              {chat.length === 0 && (
                <p className="text-sm text-gray-400 text-center pt-6">
                  Ask a question or use a suggestion below
                </p>
              )}
              {chat.map((msg) => (
                <div key={msg.id}>
                  <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                        msg.role === "user"
                          ? "bg-amber-500 text-white rounded-br-sm"
                          : "bg-gray-100 text-gray-800 rounded-bl-sm"
                      }`}
                    >
                      {msg.text.split("**").map((part, j) =>
                        // biome-ignore lint/suspicious/noArrayIndexKey: inline bold parsing
                        j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                      )}
                    </div>
                  </div>
                  {/* Purchase order */}
                  {msg.purchaseOrder && msg.purchaseOrder.length > 0 && (
                    <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                      <p className="text-xs font-semibold text-amber-700 mb-2">📦 Purchase Order</p>
                      {msg.purchaseOrder.map((group) => (
                        <div key={group.supplier} className="mb-2">
                          <p className="text-xs font-bold text-gray-700">{group.supplier}</p>
                          {group.items.map((item) => (
                            <p key={item.name} className="text-xs text-gray-600 ml-2">
                              · {item.name}: {item.qty} {item.unit}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chips */}
            {chat.length === 0 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {CHIPS.map((chip) => (
                  <button
                    type="button"
                    key={chip}
                    onClick={() => sendMessage(chip)}
                    className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1.5 rounded-full hover:bg-amber-100 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                  placeholder="Ask about your inventory…"
                  className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => sendMessage(input)}
                  disabled={aiLoading || !input.trim()}
                  className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selling points */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {[
          ["📦", "Know exactly what to order before you run out"],
          ["💬", "Update stock with plain English — no spreadsheets"],
          ["🛒", "Generates a ready-to-send purchase order in seconds"],
          ["🔗", "Connects to Toast POS, Square, Shopify, and QuickBooks"],
        ].map(([icon, text]) => (
          <div
            key={text}
            className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3"
          >
            <span className="text-lg">{icon}</span>
            <span className="text-sm text-amber-800">{text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 bg-gray-900 rounded-2xl p-6 text-center">
        <p className="text-white font-semibold mb-1">Automate this for your business</p>
        <p className="text-gray-400 text-sm mb-4">Connect your POS or spreadsheet in under a day</p>
        <button
          type="button"
          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Connect My Inventory System →
        </button>
      </div>
    </div>
  );
}
