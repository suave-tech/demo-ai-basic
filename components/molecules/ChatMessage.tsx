interface ChatMessageProps {
  role: "user" | "bot" | "assistant";
  text: string;
  timestamp?: Date;
  variant?: "emergency" | "guardrail" | "default";
  guardrailLabel?: string;
  guardrailPhone?: string;
}

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function ChatMessage({
  role,
  text,
  timestamp,
  variant = "default",
  guardrailLabel,
  guardrailPhone,
}: ChatMessageProps) {
  const isUser = role === "user";

  if (variant === "emergency") {
    return (
      <div className="flex justify-start">
        <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 max-w-[90%]">
          <p className="text-xs text-red-800 font-semibold">{text}</p>
        </div>
      </div>
    );
  }

  if (variant === "guardrail") {
    return (
      <div className="flex justify-start">
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 max-w-[90%]">
          {guardrailLabel && (
            <div className="flex items-center gap-1 mb-1">
              <span className="text-xs font-semibold text-amber-700">{guardrailLabel}</span>
            </div>
          )}
          <p className="text-xs text-amber-800">{text}</p>
          {guardrailPhone && (
            <p className="text-xs text-amber-600 mt-1 font-medium">{guardrailPhone}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
          isUser
            ? "bg-brand-400 text-white rounded-br-sm"
            : "bg-white text-gray-800 shadow-sm rounded-bl-sm"
        }`}
      >
        {text}
        {timestamp && (
          <p className={`text-xs mt-0.5 ${isUser ? "text-white/60" : "text-gray-400"}`}>
            {formatTime(timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
