"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "./theme-script";

export type Theme = "light" | "dark" | "auto";
const EVENT = "themechange";

const read = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ?? "auto";

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "auto") delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (theme === "auto") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Private mode: the choice lasts until the page is closed.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Switches to the opposite of what is on screen now. */
export function toggleTheme() {
  const current = read();
  const isDark =
    current === "dark" ||
    (current === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  setTheme(isDark ? "light" : "dark");
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener(EVENT, notify);
      return () => window.removeEventListener(EVENT, notify);
    },
    read,
    () => "auto",
  );
}
