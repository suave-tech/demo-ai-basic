"use client";
import { useState } from "react";
import { TypingIndicator } from "@/components/atoms/TypingIndicator";
import { BusinessSwitcher } from "@/components/molecules/BusinessSwitcher";
import { ChatInput } from "@/components/molecules/ChatInput";
import { ChatMessage } from "@/components/molecules/ChatMessage";
import { SuggestionChips } from "@/components/molecules/SuggestionChips";
import { CtaSection } from "@/components/organisms/CtaSection";
import { SellingPointsGrid } from "@/components/organisms/SellingPointsGrid";
import { DemoLayout } from "@/components/templates/DemoLayout";
import { type BizKey, BUSINESSES, getAIResponse } from "@/lib/config/chat-widget";
import { useChatState } from "@/lib/hooks/useChatState";

export default function ChatWidgetDemo() {
  const [bizKey, setBizKey] = useState<BizKey>("retail");
  const [open, setOpen] = useState(false);
  const chat = useChatState({ delayRange: { min: 900, max: 1500 } });

  const biz = BUSINESSES[bizKey];

  function switchBiz(key: string) {
    setBizKey(key as BizKey);
    chat.reset();
    setOpen(false);
  }

  function openChat() {
    if (chat.messages.length === 0) {
      chat.setMessages([
        {
          id: 0,
          role: "bot",
          text: `Hi there! \uD83D\uDC4B Welcome to ${biz.name}. How can I help you today?`,
          ts: new Date(),
        },
      ]);
    }
    setOpen(true);
  }

  function handleSend(text: string) {
    chat.send(text, (t) => ({ text: getAIResponse(bizKey, t) }));
  }

  const bizOptions = (Object.keys(BUSINESSES) as BizKey[]).map((key) => ({
    key,
    label: BUSINESSES[key].name,
  }));

  return (
    <DemoLayout
      demoNumber={7}
      title="24/7 AI Customer Support Chat"
      subtitle="Answers customers instantly \u2014 even when you're closed"
      maxWidth="lg"
    >
      <BusinessSwitcher options={bizOptions} activeKey={bizKey} onSelect={switchBiz} />

      {/* Mock website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        {/* Mock nav */}
        <div className="bg-brand-400 px-6 py-3 flex items-center justify-between">
          <span className="text-white font-bold text-lg">{biz.name}</span>
          <div className="flex gap-6 text-white text-sm opacity-80">
            {["Home", "About", "Services", "Contact"].map((n) => (
              <span key={n} className="cursor-default hidden sm:block">
                {n}
              </span>
            ))}
          </div>
        </div>

        {/* Mock hero */}
        <div className="px-8 py-10 text-center border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Welcome
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{biz.name}</h2>
          <p className="text-gray-500 text-sm">{biz.tagline}</p>
          <div className="mt-4 flex justify-center gap-3">
            <div className="h-2.5 bg-gray-200 rounded-full w-20" />
            <div className="h-2.5 bg-gray-200 rounded-full w-28" />
            <div className="h-2.5 bg-gray-200 rounded-full w-16" />
          </div>
        </div>

        {/* Mock content */}
        <div className="px-8 py-6 opacity-40">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-100 rounded-xl" />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2.5 bg-gray-200 rounded w-full" />
            <div className="h-2.5 bg-gray-200 rounded w-4/5" />
            <div className="h-2.5 bg-gray-200 rounded w-3/5" />
          </div>
        </div>

        {/* Chat bubble */}
        {!open && (
          <button
            type="button"
            onClick={openChat}
            className="absolute bottom-5 right-5 bg-brand-400 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 hover:bg-brand-500 transition-transform"
          >
            &#x1F4AC;
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-lime-400 rounded-full border-2 border-white animate-pulse" />
          </button>
        )}

        {/* Chat window */}
        {open && (
          <div
            className="absolute bottom-5 right-5 w-80 flex flex-col overflow-hidden"
            style={{ maxHeight: 420 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="bg-brand-400 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold text-white">
                    {biz.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold leading-tight">{biz.name}</p>
                    <p className="text-white/70 text-xs">Typically replies instantly</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-white/70 hover:text-white text-lg leading-none"
                >
                  &times;
                </button>
              </div>

              {/* Messages */}
              <div
                className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50"
                style={{ maxHeight: 260 }}
              >
                {chat.messages.map((msg) => (
                  <ChatMessage key={msg.id} role={msg.role} text={msg.text} timestamp={msg.ts} />
                ))}
                {chat.typing && <TypingIndicator />}
                <div ref={chat.messagesEndRef} />
              </div>

              {/* Chips */}
              {!chat.chipsUsed && chat.messages.length === 1 && (
                <SuggestionChips chips={biz.chips} onSelect={handleSend} />
              )}

              {/* Input */}
              <ChatInput
                value={chat.input}
                onChange={chat.setInput}
                onSend={() => handleSend(chat.input)}
                disabled={chat.typing}
              />
            </div>
          </div>
        )}
      </div>

      <SellingPointsGrid
        points={[
          ["\uD83D\uDD50", "Answers customers 24/7 \u2014 even when you're closed"],
          ["\uD83D\uDCAC", "Handles FAQs so your team handles real problems"],
          ["\uD83D\uDE80", "Set up in under a day with your own business info"],
          ["\uD83D\uDCCA", "Every conversation logged \u2014 see what customers ask"],
        ]}
      />

      <CtaSection
        title="Want this on your website?"
        subtitle="We set it up with your real business info in under a day"
        buttonText="Talk to Us \u2192"
      />
    </DemoLayout>
  );
}
