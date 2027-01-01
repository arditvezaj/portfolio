import { About } from "@/components/about";
import { BackendWork } from "@/components/backend-work";
import { CaseStudies } from "@/components/case-studies";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Intro } from "@/components/intro";
import { PhoneStage } from "@/components/phone/phone-stage";
import { Section } from "@/components/section";
import { Skills } from "@/components/skills";
import { WebShowcase } from "@/components/web/web-showcase";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";

/** The whole portfolio, in one language. */
export function SitePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { sections } = content;
  return (
    <>
      <Header content={content} />
      <main id="top">
        <PhoneStage intro={<Intro content={content} />} />
        <Section id="work" {...sections.work}>
          <CaseStudies content={content} />
        </Section>
        <Section id="web" {...sections.web}>
          <WebShowcase />
        </Section>
        <Section id="backend" {...sections.backend}>
          <BackendWork content={content} />
        </Section>
        <Section id="experience" {...sections.experience}>
          <Experience content={content} />
        </Section>
        <Section id="skills" {...sections.skills}>
          <Skills content={content} />
        </Section>
        <Section id="about" {...sections.about}>
          <About content={content} />
        </Section>
        <Contact content={content} />
      </main>
    </>
  );
}
