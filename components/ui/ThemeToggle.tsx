"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { useUI } from "@/lib/store";
import { applyTheme, readChoice, resolve, saveChoice, type ThemeChoice } from "@/lib/theme";

/** Keeps the store in step with <html data-theme>, and follows the device while on "auto". */
export function ThemeSync() {
  const setTheme = useUI((s) => s.setTheme);
  useEffect(() => {
    const choice = readChoice();
    const theme = resolve(choice);
    applyTheme(theme);
    setTheme(theme, choice);
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (useUI.getState().themeChoice !== "auto") return;
      const t = mq.matches ? "light" : "dark";
      applyTheme(t);
      setTheme(t, "auto");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setTheme]);
  return null;
}

function choose(choice: ThemeChoice) {
  saveChoice(choice);
  const theme = resolve(choice);
  applyTheme(theme);
  useUI.getState().setTheme(theme, choice);
}

/** Header switch: one tap flips between light and dark. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useUI((s) => s.theme);
  const next = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={() => choose(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline-strong bg-carbon text-titanium transition-colors hover:border-gold hover:text-gold-ink ${className}`}
    >
      <Icon aria-hidden size={18} strokeWidth={1.6} />
    </button>
  );
}

const OPTIONS: { value: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { value: "auto", label: "Auto", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

/** Menu control: Auto (follow my device), Light or Dark. */
export function ThemeChooser() {
  const choice = useUI((s) => s.themeChoice);
  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 border border-hairline-strong">
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const on = value === choice;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => choose(value)}
            className={`label inline-flex min-h-11 items-center justify-center gap-2 transition-colors ${
              on ? "bg-gold text-ink" : "text-titanium-dim hover:text-titanium"
            }`}
          >
            <Icon aria-hidden size={15} strokeWidth={1.6} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
