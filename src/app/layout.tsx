import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { LandscapeDefs } from "@/components/landscape";
import { about, jobs, person, seo, skills } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  authors: [{ name: person.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: person.name,
    title: seo.title,
    description: seo.description,
    firstName: "Ardit",
    lastName: "Vezaj",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e3ebea" },
    { media: "(prefers-color-scheme: dark)", color: "#0f2329" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  description: person.intro,
  email: `mailto:${person.email}`,
  url: siteUrl,
  sameAs: [person.github.href, person.linkedin.href],
  worksFor: { "@type": "Organization", name: jobs[0].company },
  alumniOf: about.education[0].school,
  knowsAbout: skills.slice(0, 4).flatMap((group) => group.items),
  knowsLanguage: about.languages.map((language) => language.name),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The script below sets data-theme before React starts.
    <html lang="en" className={`${mona.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#work"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-accent px-5 py-3 font-semibold text-on-accent focus:translate-y-0"
        >
          Skip to work
        </a>
        <LandscapeDefs />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
