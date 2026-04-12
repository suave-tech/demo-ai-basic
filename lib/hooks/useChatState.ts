"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { delay } from "@/lib/mockAI";

export interface ChatMsg {
  id: number;
  role: "bot" | "user";
  text: string;
  ts: Date;
  [key: string]: unknown;
}

interface UseChatStateOptions {
  delayRange?: { min: number; max: number };
}

export function useChatState(options: UseChatStateOptions = {}) {
  const { delayRange = { min: 800, max: 1300 } } = options;

  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chipsUsed, setChipsUsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = useCallback(
    async (
      text: string,
      getResponse: (text: string) => Record<string, unknown> | Promise<Record<string, unknown>>
    ) => {
      if (!text.trim() || typing) return;
      setChipsUsed(true);
      setInput("");
      setMessages((prev) => [...prev, { id: Date.now(), role: "user", text, ts: new Date() }]);
      setTyping(true);
      await delay(delayRange.min + Math.random() * (delayRange.max - delayRange.min));
      const response = await getResponse(text);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          text: (response.text as string) ?? "",
          ts: new Date(),
          ...response,
        },
      ]);
      setTyping(false);
    },
    [typing, delayRange.min, delayRange.max]
  );

  const reset = useCallback(() => {
    setMessages([]);
    setInput("");
    setTyping(false);
    setChipsUsed(false);
  }, []);

  return {
    messages,
    setMessages,
    input,
    setInput,
    typing,
    chipsUsed,
    setChipsUsed,
    messagesEndRef,
    send,
    reset,
  };
}
