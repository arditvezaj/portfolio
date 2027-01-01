import { Download } from "lucide-react";
import { nav, person } from "@/content/site";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-ground/90 backdrop-blur-md">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <a href="#top" className="title flex min-h-11 items-center text-lg">
          {person.name}
        </a>
        <nav aria-label="Sections" className="max-lg:hidden">
          <ul className="flex gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-full px-4 font-medium transition-colors hover:bg-panel"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <a
            href={person.cv}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 font-semibold text-ground"
          >
            <Download aria-hidden="true" className="size-4" />
            <span>
              <span className="sr-only sm:not-sr-only">Download </span>CV
            </span>
          </a>
          <MobileMenu links={nav} />
        </div>
      </div>
    </header>
  );
}
