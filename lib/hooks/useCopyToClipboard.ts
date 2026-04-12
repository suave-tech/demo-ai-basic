"use client";
import { useCallback, useState } from "react";

export function useCopyToClipboard(resetDelayMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = useCallback(
    (key: string, text: string) => {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), resetDelayMs);
    },
    [resetDelayMs]
  );

  return { copiedKey, copy };
}
