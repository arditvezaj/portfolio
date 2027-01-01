import { LandscapeDefs } from "@/components/landscape";
import { getContent } from "@/content";
import { ContentProvider } from "@/content/context";
import { localeInfo, type Locale } from "@/i18n/locales";
import { mona } from "@/lib/font";
import { siteUrl } from "@/lib/site-url";
import { themeScript } from "@/lib/theme-script";
import "@/app/globals.css";

/** The document around the page. Each language has its own root layout that uses it. */
export function SiteLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const content = getContent(locale);
  const { ui, person, nav, mobileApps, webApps, jobs, skills, about } = content;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    description: person.intro,
    email: `mailto:${person.email}`,
    url: new URL(localeInfo[locale].path, siteUrl).href,
    sameAs: [person.github.href, person.linkedin.href],
    worksFor: { "@type": "Organization", name: jobs[0].company },
    alumniOf: about.education[0].school,
    knowsAbout: skills.slice(0, 4).flatMap((group) => group.items),
    knowsLanguage: about.languages.map((language) => language.name),
  };

  return (
    // The script below sets data-theme before React starts.
    <html lang={locale} className={`${mona.variable} antialiased`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- a root layout uses this. */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#work"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-accent px-5 py-3 font-semibold text-on-accent focus:translate-y-0"
        >
          {ui.skipToWork}
        </a>
        <LandscapeDefs />
        <ContentProvider
          value={{ locale, ui, person, nav, mobileApps, webApps, jobs, skills, about }}
        >
          {children}
        </ContentProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
