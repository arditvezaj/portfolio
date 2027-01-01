import { Download } from "lucide-react";
import { person } from "@/content/site";
import { CopyEmail } from "./copy-email";
import { Landscape } from "./landscape";
import { ExternalLink } from "./ui/links";

/** The page ends on the landscape the screens have been showing. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="home-ink relative isolate mt-12 overflow-hidden"
    >
      <Landscape width={2400} top={60} />
      <div className="wrap flex min-h-[42rem] flex-col items-start pt-20 pb-72 md:min-h-[50rem] md:pt-28">
        <h2 id="contact-title" className="display text-[clamp(2.4rem,6vw,5.25rem)]">
          Let’s talk
        </h2>
        <p className="mt-4 max-w-[32rem] text-lg">
          I’m looking for a full-stack, backend, frontend or mobile role. Email is the quickest way
          to reach me.
        </p>
        <a
          href={`mailto:${person.email}`}
          className="title text-link mt-8 max-w-full text-[clamp(1.35rem,4.2vw,2.75rem)] [overflow-wrap:anywhere]"
        >
          {person.email}
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <CopyEmail
            email={person.email}
            className="min-h-12 rounded-full bg-accent px-6 font-semibold text-on-accent"
          />
          <ExternalLink link={person.linkedin} />
          <ExternalLink link={person.github} />
          <a
            href={person.cv}
            download
            className="text-link inline-flex min-h-11 items-center gap-1.5 font-medium"
          >
            <Download aria-hidden="true" className="size-4" />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
