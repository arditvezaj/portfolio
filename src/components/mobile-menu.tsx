"use client";

import { Menu } from "lucide-react";
import { useRef } from "react";
import type { Link } from "@/content/types";

/** Section links below 1024px. The browser handles Escape and outside taps. */
export function MobileMenu({ links }: { links: Link[] }) {
  const menu = useRef<HTMLDivElement>(null);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="sections-menu"
        aria-label="Sections"
        className="grid size-11 place-items-center rounded-full transition-colors hover:bg-panel"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>
      <div
        ref={menu}
        id="sections-menu"
        popover="auto"
        className="inset-auto top-16 right-4 m-0 w-60 rounded-3xl border border-line bg-panel p-2 text-ink shadow-[0_24px_50px_-18px_rgb(6_22_27/0.6)]"
      >
        <nav aria-label="Sections">
          <ul>
            {links.map((link) => (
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
      </div>
    </div>
  );
}
