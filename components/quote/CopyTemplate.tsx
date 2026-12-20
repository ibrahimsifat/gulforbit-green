"use client";
import { useState } from "react";
import { IconCheck, IconBoq } from "@/components/icons";

export function CopyTemplate({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {}
      }}
      className="btn-ghost"
    >
      {copied ? <IconCheck className="h-5 w-5 text-sap-500" /> : <IconBoq className="h-5 w-5 text-sap-500" />}
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
