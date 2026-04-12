"use client";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  placeholder = "Type a message\u2026",
}: ChatInputProps) {
  return (
    <div className="p-2.5 border-t border-gray-100 bg-white flex gap-2">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSend()}
        placeholder={placeholder}
        className="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-300"
      />
      <button
        type="button"
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className="bg-brand-400 disabled:opacity-50 text-white text-xs px-3 py-2 rounded-xl font-semibold hover:bg-brand-500 transition-colors"
      >
        &rarr;
      </button>
    </div>
  );
}
