"use client";
import { useEffect, useRef } from "react";
import { TypingIndicator } from "@/components/atoms/TypingIndicator";
import { ChatInput } from "@/components/molecules/ChatInput";
import { SuggestionChips } from "@/components/molecules/SuggestionChips";

interface Message {
  id: number;
  role: "user" | "bot" | "assistant";
  text: string;
  ts?: Date;
}

interface ChatPanelProps {
  headerTitle: string;
  headerSubtitle?: string;
  headerInitial?: string;
  messages: Message[];
  input: string;
  onInputChange: (value: string) => void;
  onSend: (text: string) => void;
  typing: boolean;
  chips?: string[];
  showChips?: boolean;
  onClose?: () => void;
  placeholder?: string;
  renderMessage: (msg: Message) => React.ReactNode;
}

export function ChatPanel({
  headerTitle,
  headerSubtitle,
  headerInitial,
  messages,
  input,
  onInputChange,
  onSend,
  typing,
  chips,
  showChips = false,
  onClose,
  placeholder,
  renderMessage,
}: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-brand-400 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white">
            {headerInitial ?? headerTitle.charAt(0)}
          </div>
          <div>
            <p className="text-white text-xs font-semibold leading-tight">{headerTitle}</p>
            {headerSubtitle && (
              <p className="text-white/70 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-lime-400 rounded-full inline-block" />
                {headerSubtitle}
              </p>
            )}
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-white text-lg leading-none"
          >
            &times;
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50" style={{ maxHeight: 260 }}>
        {messages.map((msg) => (
          <div key={msg.id}>{renderMessage(msg)}</div>
        ))}
        {typing && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Chips */}
      {showChips && chips && chips.length > 0 && (
        <SuggestionChips chips={chips} onSelect={(chip) => onSend(chip)} />
      )}

      {/* Input */}
      <ChatInput
        value={input}
        onChange={onInputChange}
        onSend={() => onSend(input)}
        disabled={typing}
        placeholder={placeholder}
      />
    </div>
  );
}
