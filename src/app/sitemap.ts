import type { MetadataRoute } from "next";
import { chartEnd } from "@/content/site";
import { localeInfo, locales } from "@/i18n/locales";
import { siteUrl } from "@/lib/site-url";
import { languageUrls } from "@/site/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}${localeInfo[locale].path}`,
    lastModified: `${chartEnd}-01`,
    alternates: { languages: languageUrls(siteUrl) },
  }));
}
