"use client";

import { Moon, Sun } from "lucide-react";
import { useContent } from "@/content/context";
import { toggleTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { ui } = useContent();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ui.switchTheme}
      title={ui.switchTheme}
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-panel"
    >
      {/* CSS picks the icon, so it is right before JavaScript runs. */}
      <Sun aria-hidden="true" className="show-in-dark size-5" />
      <Moon aria-hidden="true" className="show-in-light size-5" />
    </button>
  );
}
