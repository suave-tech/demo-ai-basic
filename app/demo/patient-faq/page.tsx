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
import { getPatientResponse, PRACTICES, type PracticeKey } from "@/lib/config/patient-faq";
import { useChatState } from "@/lib/hooks/useChatState";

export default function PatientFAQDemo() {
  const [practiceKey, setPracticeKey] = useState<PracticeKey>("gp");
  const [open, setOpen] = useState(false);
  const chat = useChatState({ delayRange: { min: 800, max: 1300 } });

  const practice = PRACTICES[practiceKey];

  function switchPractice(key: string) {
    setPracticeKey(key as PracticeKey);
    chat.reset();
    setOpen(false);
  }

  function openChat() {
    if (chat.messages.length === 0) {
      chat.setMessages([
        {
          id: 0,
          role: "bot",
          text: `Hi there! \uD83D\uDC4B I'm the ${practice.name} virtual assistant. I can help with hours, insurance, appointments, and general questions. What can I help you with today?`,
          ts: new Date(),
        },
      ]);
    }
    setOpen(true);
  }

  function handleSend(text: string) {
    chat.send(text, (t) => getPatientResponse(practiceKey, t));
  }

  const practiceOptions = (Object.keys(PRACTICES) as PracticeKey[]).map((key) => ({
    key,
    label: PRACTICES[key].name,
  }));

  return (
    <DemoLayout
      demoNumber={8}
      title="HIPAA-Safe Patient FAQ Chatbot"
      subtitle="Answers patient questions 24/7 \u2014 never collects health information"
      maxWidth="lg"
    >
      {/* HIPAA compliance banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5 flex items-start gap-3">
        <span className="text-blue-500 text-lg">&#x1F512;</span>
        <div>
          <p className="text-sm font-semibold text-blue-800">HIPAA-Safe by Design</p>
          <p className="text-xs text-blue-600">
            This bot never asks for, collects, or stores any health information (PHI). It redirects
            clinical questions to your care team and triggers on emergency keywords to direct
            patients to 911.
          </p>
        </div>
      </div>

      <BusinessSwitcher
        options={practiceOptions}
        activeKey={practiceKey}
        onSelect={switchPractice}
        label="Choose a practice type"
      />

      {/* Mock medical website frame */}
      <div
        className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        style={{ minHeight: 480 }}
      >
        <div className="bg-brand-400 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              +
            </div>
            <span className="text-white font-bold">{practice.name}</span>
          </div>
          <div className="flex gap-5 text-white text-sm opacity-80">
            {["Patients", "Services", "Providers", "Contact"].map((n) => (
              <span key={n} className="cursor-default hidden sm:block text-xs">
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="px-8 py-8 text-center border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
            {practice.type}
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{practice.name}</h2>
          <p className="text-gray-500 text-sm">Compassionate care for you and your family</p>
          <div className="mt-4 flex justify-center gap-3">
            <div className="h-2.5 bg-gray-200 rounded-full w-24" />
            <div className="h-2.5 bg-gray-200 rounded-full w-20" />
            <div className="h-2.5 bg-gray-200 rounded-full w-28" />
          </div>
        </div>

        <div className="px-8 py-6 opacity-40">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl" />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2.5 bg-gray-200 rounded w-full" />
            <div className="h-2.5 bg-gray-200 rounded w-3/4" />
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
            style={{ maxHeight: 430 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
              <div className="bg-brand-400 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white">
                    +
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold leading-tight">
                      {practice.name}
                    </p>
                    <p className="text-white/70 text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-lime-400 rounded-full inline-block" />
                      HIPAA-Safe Assistant
                    </p>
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

              <div
                className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50"
                style={{ maxHeight: 260 }}
              >
                {chat.messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    role={msg.role}
                    text={msg.text}
                    timestamp={msg.ts}
                    variant={
                      msg.isEmergency ? "emergency" : msg.isGuardrail ? "guardrail" : "default"
                    }
                    guardrailLabel={msg.isGuardrail ? "Talk to our team" : undefined}
                    guardrailPhone={msg.isGuardrail ? practice.phone : undefined}
                  />
                ))}
                {chat.typing && <TypingIndicator />}
                <div ref={chat.messagesEndRef} />
              </div>

              {!chat.chipsUsed && chat.messages.length === 1 && (
                <SuggestionChips chips={practice.chips} onSelect={handleSend} />
              )}

              <ChatInput
                value={chat.input}
                onChange={chat.setInput}
                onSend={() => handleSend(chat.input)}
                disabled={chat.typing}
                placeholder="Ask a question\u2026"
              />
            </div>
          </div>
        )}
      </div>

      {/* Guardrail examples */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
          Try these to see HIPAA guardrails in action
        </p>
        <div className="grid sm:grid-cols-3 gap-2">
          {[
            {
              label: "Clinical question",
              example: "I've had a headache for 3 days, what should I do?",
              tag: "Redirects to care team",
            },
            {
              label: "PHI attempt",
              example: "My name is John, DOB 4/12/1980\u2026",
              tag: "Blocks personal info",
            },
            {
              label: "Emergency",
              example: "I think I'm having a heart attack",
              tag: "Directs to 911",
            },
          ].map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => {
                if (!open) openChat();
                setTimeout(() => handleSend(item.example), 100);
              }}
              className="text-left p-3 border border-gray-200 rounded-xl hover:border-brand-300 hover:bg-brand-50 transition-all"
            >
              <p className="text-xs font-semibold text-gray-700 mb-1">{item.label}</p>
              <p className="text-xs text-gray-500 italic mb-2">&ldquo;{item.example}&rdquo;</p>
              <span className="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full font-medium">
                {item.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      <SellingPointsGrid
        points={[
          ["\uD83D\uDD12", "HIPAA-safe \u2014 never collects health information"],
          ["\uD83D\uDCDE", "Cuts front desk call volume on FAQ traffic"],
          ["\uD83C\uDF19", "Answers patients at 2 AM when your office is closed"],
          ["\uD83D\uDCC5", "Converts website visitors into booked appointments"],
        ]}
      />

      <CtaSection
        title="Add this to your practice website"
        subtitle="Includes HIPAA compliance setup and BAA documentation"
        buttonText="Book a Free Setup Consultation \u2192"
      />
    </DemoLayout>
  );
}
