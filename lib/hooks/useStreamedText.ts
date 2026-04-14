"use client";
import { useEffect, useState } from "react";

/**
 * Reveals text word-by-word to simulate streaming AI output.
 * Pass the final text and get back a progressively-revealed version.
 */
export function useStreamedText(
  finalText: string | null,
  { wordsPerTick = 2, intervalMs = 40 }: { wordsPerTick?: number; intervalMs?: number } = {}
): { displayText: string; isStreaming: boolean } {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState<string | null>(null);

  // Reset when text changes
  useEffect(() => {
    if (finalText !== currentText) {
      setCurrentText(finalText);
      setWordIndex(0);
    }
  }, [finalText, currentText]);

  const words = finalText?.split(/\s+/) ?? [];
  const totalWords = words.length;

  useEffect(() => {
    if (!finalText || wordIndex >= totalWords) return;

    const timer = setInterval(() => {
      setWordIndex((prev) => Math.min(prev + wordsPerTick, totalWords));
    }, intervalMs);

    return () => clearInterval(timer);
  }, [finalText, wordIndex, totalWords, wordsPerTick, intervalMs]);

  const displayText = finalText ? words.slice(0, wordIndex).join(" ") : "";
  const isStreaming = wordIndex < totalWords;

  return { displayText, isStreaming };
}
