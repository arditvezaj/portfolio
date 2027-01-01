/** English lives at "/", the others under their own path. */
export const locales = ["en", "sq", "de"] as const;
export type Locale = (typeof locales)[number];

export const localeInfo: Record<Locale, { name: string; short: string; path: string; og: string }> = {
  en: { name: "English", short: "EN", path: "/", og: "en_US" },
  sq: { name: "Shqip", short: "SQ", path: "/sq", og: "sq_XK" },
  de: { name: "Deutsch", short: "DE", path: "/de", og: "de_DE" },
};
