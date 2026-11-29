"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

/** The charter's own technical wording, one tap away for readers who want it. */
export function TechDetail({ text, className = "" }: { text: string; className?: string }) {
  if (!text) return null;
  return (
    <details className={`group ${className}`}>
      <summary className="label cursor-pointer list-none text-gold-ink [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Technical detail +</span>
        <span className="hidden group-open:inline">Hide technical detail</span>
      </summary>
      <p className="mt-2 text-[0.8125rem] leading-relaxed text-titanium-dim">{text}</p>
    </details>
  );
}

/** Link straight to one council, so it can be sent to the right ministry or partner. */
export function councilHash(key: string) {
  return `#council-${key}`;
}

export function CopyLink({ councilKey, className = "" }: { councilKey: string; className?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}${councilHash(councilKey)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link", url);
    }
    window.history.replaceState(null, "", councilHash(councilKey));
    setDone(true);
    window.setTimeout(() => setDone(false), 2200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`label inline-flex min-h-11 items-center justify-center gap-2 border border-gold/60 px-4 py-2.5 text-gold-ink transition-colors hover:border-gold hover:bg-gold/10 ${className}`}
    >
      {done ? <Check aria-hidden size={15} /> : <Link2 aria-hidden size={15} />}
      <span aria-live="polite">{done ? "Link copied" : "Copy link to this council"}</span>
    </button>
  );
}
