import type { Metadata } from "next";
import Link from "next/link";
import { Landscape, LandscapeDefs } from "@/components/landscape";
import { buttonStyles } from "@/components/ui/buttons";
import { localeInfo, locales } from "@/i18n/locales";
import { mona } from "@/lib/font";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found, Ardit Vezaj" };

/** The language is unknown here, so the page offers all of them. */
const portfolio = { en: "Go to the portfolio", sq: "Shko te portofoli", de: "Zum Portfolio" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${mona.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LandscapeDefs />
        <main className="home-ink relative isolate min-h-dvh">
          <Landscape />
          <div className="wrap pt-28">
            <h1 className="display text-[clamp(2.4rem,6vw,5rem)]">This page doesn’t exist</h1>
            <p className="mt-4 mb-8 text-lg">Everything on this site is on one page.</p>
            <ul className="flex flex-wrap gap-3">
              {locales.map((locale) => (
                <li key={locale}>
                  <Link
                    href={localeInfo[locale].path}
                    lang={locale}
                    hrefLang={locale}
                    className={buttonStyles.primary}
                  >
                    {portfolio[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </body>
    </html>
  );
}
