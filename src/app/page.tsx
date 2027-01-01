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

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <PhoneStage intro={<Intro />} />
        <Section
          id="work"
          title="Three platforms, from the phone to the database"
          lead="Each one has a mobile app, a web dashboard and an API. Two are my own, one was client work."
        >
          <CaseStudies />
        </Section>
        <Section id="web" title="Web apps" lead="Two dashboards and two live sites. Switch tabs to try them.">
          <WebShowcase />
        </Section>
        <Section id="backend" title="Backend work">
          <BackendWork />
        </Section>
        <Section id="experience" title="Experience">
          <Experience />
        </Section>
        <Section id="skills" title="Skills">
          <Skills />
        </Section>
        <Section id="about" title="About">
          <About />
        </Section>
        <Contact />
      </main>
    </>
  );
}
