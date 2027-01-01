import type { Metadata, Viewport } from "next";
import { getContent } from "@/content";
import { localeInfo, locales, type Locale } from "@/i18n/locales";
import { siteUrl } from "@/lib/site-url";

/** Tells search engines where each language lives. */
export const languageUrls = (base = "") => ({
  ...Object.fromEntries(locales.map((locale) => [locale, `${base}${localeInfo[locale].path}`])),
  "x-default": `${base}/`,
});

export function siteMetadata(locale: Locale): Metadata {
  const { seo, person } = getContent(locale);
  const { path, og } = localeInfo[locale];
  return {
    metadataBase: new URL(siteUrl),
    title: seo.title,
    description: seo.description,
    authors: [{ name: person.name, url: siteUrl }],
    alternates: { canonical: path, languages: languageUrls() },
    openGraph: {
      type: "profile",
      url: path,
      siteName: person.name,
      title: seo.title,
      description: seo.description,
      locale: og,
      alternateLocale: locales.filter((item) => item !== locale).map((item) => localeInfo[item].og),
      firstName: "Ardit",
      lastName: "Vezaj",
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  };
}

export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e3ebea" },
    { media: "(prefers-color-scheme: dark)", color: "#0f2329" },
  ],
};
