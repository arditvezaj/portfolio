import { locales, type Locale } from "@/i18n/locales";
import { site } from "./site";
import type { Site, Source, Translations } from "./types";
import { ui, type Ui } from "./ui";

export type Content = Site & { locale: Locale; ui: Ui };

const isTranslations = (value: object): value is Translations =>
  locales.every((locale) => locale in value);

/** Replaces every { en, sq, de } with the text or number of one language. */
function pick<T>(value: Source<T>, locale: Locale): T {
  if (Array.isArray(value)) return value.map((item) => pick(item, locale)) as T;
  if (typeof value !== "object" || value === null) return value as T;
  if (isTranslations(value)) return value[locale] as T;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, pick(item, locale)]),
  ) as T;
}

const contents = Object.fromEntries(
  locales.map((locale) => [
    locale,
    { ...pick<Site>(site, locale), ui: pick<Ui>(ui, locale), locale },
  ]),
) as Record<Locale, Content>;

/** Everything the site says, in one language. */
export const getContent = (locale: Locale) => contents[locale];
