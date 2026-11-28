"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { briefing, contact } from "@/content/briefing";
import { useUI } from "@/lib/store";

const field =
  "mt-1.5 w-full rounded-sharp border border-hairline-strong bg-obsidian px-3.5 py-3 text-[1rem] text-titanium placeholder:text-steel focus:border-gold focus:outline-none";

/** The site's one conversion point: a short request for a private briefing. */
export default function Briefing() {
  const open = useUI((s) => s.briefingOpen);
  const topic = useUI((s) => s.briefingTopic);
  const close = useUI((s) => s.closeBriefing);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="briefing-scrim"
            className="fixed inset-0 z-[60] bg-[rgb(10_16_30/0.7)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <BriefingForm key="briefing" topic={topic} close={close} />
        </>
      )}
    </AnimatePresence>
  );
}

/** Mounted fresh on every open, so its state starts clean. */
function BriefingForm({ topic, close }: { topic: string | null; close: () => void }) {
  const firstRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState(false);
  const [chosen, setChosen] = useState<string>(
    topic && briefing.topics.includes(topic) ? topic : briefing.topics[0],
  );

  useEffect(() => {
    const t = window.setTimeout(() => firstRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (contact.bookingUrl) {
      window.open(contact.bookingUrl, "_blank", "noopener");
      return;
    }
    if (!contact.email) {
      // No destination confirmed yet: say so, never pretend it was sent.
      setNotice(true);
      return;
    }
    const subject = `Briefing request: ${get("topic")}`;
    const body = [
      `Name: ${get("name")}`,
      `Organisation: ${get("organisation")}`,
      get("role") && `Role: ${get("role")}`,
      `Email: ${get("email")}`,
      `Interested in: ${get("topic")}`,
      get("message") && `\n${get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="briefing-title"
            data-lenis-prevent
            className="fixed inset-x-0 bottom-0 z-[70] max-h-[92svh] overflow-y-auto border-t border-gold/50 bg-carbon sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-[min(36rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:border"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-5 sm:px-7">
              <div>
                <h2 id="briefing-title" className="font-classical text-[1.5rem] leading-tight font-medium uppercase text-titanium">
                  {briefing.title}
                </h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-titanium-dim">{briefing.lede}</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="label -mr-1 shrink-0 border border-hairline-strong px-3 py-2.5 text-titanium transition-colors hover:border-gold hover:text-gold-bright"
              >
                Close
              </button>
            </div>

            <form onSubmit={submit} className="grid gap-4 px-5 pt-5 pb-7 sm:grid-cols-2 sm:px-7">
              <label className="block text-[0.875rem] text-titanium sm:col-span-1">
                {briefing.fields.name}
                <input ref={firstRef} name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block text-[0.875rem] text-titanium">
                {briefing.fields.organisation}
                <input name="organisation" required autoComplete="organization" className={field} />
              </label>
              <label className="block text-[0.875rem] text-titanium">
                {briefing.fields.role}
                <input name="role" autoComplete="organization-title" className={field} />
              </label>
              <label className="block text-[0.875rem] text-titanium">
                {briefing.fields.email}
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block text-[0.875rem] text-titanium sm:col-span-2">
                {briefing.fields.topic}
                <select
                  name="topic"
                  value={chosen}
                  onChange={(e) => setChosen(e.target.value)}
                  className={`${field} appearance-none`}
                >
                  {briefing.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[0.875rem] text-titanium sm:col-span-2">
                {briefing.fields.message}
                <textarea name="message" rows={3} className={`${field} resize-y`} />
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="label chamfer flex h-12 w-full items-center justify-center bg-gold px-5 font-medium text-obsidian transition-colors hover:bg-gold-light"
                >
                  {briefing.submit}
                </button>
                <p role="status" aria-live="polite" className="mt-3 text-[0.875rem] leading-relaxed text-titanium-dim">
                  {notice ? briefing.notOpen : contact.email ? briefing.privacy : ""}
                </p>
              </div>
            </form>
          </motion.div>
  );
}
