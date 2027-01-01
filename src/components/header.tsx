import { Download } from "lucide-react";
import type { Content } from "@/content";
import { LanguageMenu } from "./language-menu";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function Header({ content: { nav, person, ui, locale } }: { content: Content }) {
  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-ground/90 backdrop-blur-md">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <a href="#top" className="title flex min-h-11 shrink-0 items-center text-lg">
          {person.name}
        </a>
        <nav aria-label={ui.sections} className="max-lg:hidden">
          <ul className="flex xl:gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-full px-2.5 font-medium xl:px-4 transition-colors hover:bg-panel"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageMenu locale={locale} ui={ui} />
          <ThemeToggle />
          <a
            href={person.cv}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 font-semibold text-ground"
          >
            <Download aria-hidden="true" className="size-4" />
            <span className="max-sm:sr-only">{ui.downloadCvShort}</span>
            <span aria-hidden="true" className="sm:hidden">
              {ui.cvShort}
            </span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
