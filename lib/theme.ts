/**
 * Light and dark themes. "auto" follows the visitor's device; a choice made with the switch
 * is remembered on this device. The same rule runs as an inline script before first paint
 * (THEME_SCRIPT, in app/layout.tsx), so the page never flashes the wrong theme.
 */
export type Theme = "light" | "dark";
export type ThemeChoice = Theme | "auto";

export const THEME_KEY = "gci-theme";

export const THEME_SCRIPT = `(function(){document.documentElement.dataset.bright=/[?&]bright=white/.test(location.search)?"white":"cream";try{var s=localStorage.getItem("${THEME_KEY}");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function readChoice(): ThemeChoice {
  try {
    const s = window.localStorage.getItem(THEME_KEY);
    return s === "light" || s === "dark" ? s : "auto";
  } catch {
    return "auto";
  }
}

export function saveChoice(choice: ThemeChoice) {
  try {
    if (choice === "auto") window.localStorage.removeItem(THEME_KEY);
    else window.localStorage.setItem(THEME_KEY, choice);
  } catch {
    // Storage blocked: the choice still applies to this visit.
  }
}

export function resolve(choice: ThemeChoice): Theme {
  return choice === "auto" ? systemTheme() : choice;
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
