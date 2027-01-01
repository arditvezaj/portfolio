import { Check } from "lucide-react";
import Link from "next/link";
import { localeInfo, locales, type Locale } from "@/i18n/locales";

export function LanguageLinks({ current }: { current: Locale }) {
  return (
    <ul>
      {locales.map((locale) => (
        <li key={locale}>
          <Link
            href={localeInfo[locale].path}
            hrefLang={locale}
            lang={locale}
            prefetch={false}
            aria-current={locale === current ? "true" : undefined}
            className="flex min-h-12 items-center justify-between rounded-2xl px-4 font-medium hover:bg-ground"
          >
            {localeInfo[locale].name}
            {locale === current && <Check aria-hidden="true" className="size-5" />}
          </Link>
        </li>
      ))}
    </ul>
  );
}
