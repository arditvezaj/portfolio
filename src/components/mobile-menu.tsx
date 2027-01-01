"use client";

import { Menu } from "lucide-react";
import { useRef } from "react";
import { useContent } from "@/content/context";
import { LanguageLinks } from "./language-links";

/** Section links below 1024px. The browser handles Escape and outside taps. */
export function MobileMenu() {
  const { nav, ui, locale } = useContent();
  const menu = useRef<HTMLDivElement>(null);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="sections-menu"
        aria-label={ui.sections}
        className="grid size-11 place-items-center rounded-full transition-colors hover:bg-panel"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>
      <div
        ref={menu}
        id="sections-menu"
        popover="auto"
        className="menu w-60"
      >
        <nav aria-label={ui.sections}>
          <ul>
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => menu.current?.hidePopover()}
                  className="title flex min-h-12 items-center rounded-2xl px-4 text-lg hover:bg-ground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={ui.language} className="mt-2 border-t-2 border-line pt-2 sm:hidden">
          <LanguageLinks current={locale} />
        </nav>
      </div>
    </div>
  );
}
