import { ChevronDown } from "lucide-react";
import type { Ui } from "@/content/ui";
import type { Locale } from "@/i18n/locales";
import { LanguageLinks } from "./language-links";

/** Opens without JavaScript. On small screens the section menu has the languages. */
export function LanguageMenu({ locale, ui }: { locale: Locale; ui: Ui }) {
  return (
    <div className="max-sm:hidden">
      <button
        type="button"
        popoverTarget="language-menu"
        aria-label={`${locale.toUpperCase()}, ${ui.language}`}
        className="flex min-h-11 items-center gap-1 rounded-full px-3 font-semibold transition-colors hover:bg-panel"
      >
        {locale.toUpperCase()}
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      <div id="language-menu" popover="auto" className="menu w-44">
        <nav aria-label={ui.language}>
          <LanguageLinks current={locale} />
        </nav>
      </div>
    </div>
  );
}
