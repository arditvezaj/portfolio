"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";
import { CopyEmail } from "@/components/copy-email";
import { LanguageLinks } from "@/components/language-links";
import { useContent } from "@/content/context";
import type { Job } from "@/content/types";
import type { Ui } from "@/content/ui";
import { formatMonth } from "@/lib/dates";
import { setTheme, useTheme, type Theme } from "@/lib/theme";
import type { BuiltInId } from "./apps";

const heading = "text-[34px] leading-tight font-bold";
const group = "divide-y divide-(--ios-sep) overflow-hidden rounded-xl bg-(--ios-row)";
const groupLabel = "mt-6 mb-2 px-1 text-[15px] font-semibold text-muted";

export function BuiltInApp({ id }: { id: BuiltInId }) {
  const Content = { stack: Stack, settings: SettingsApp, cv: Cv, mail: MailApp }[id];
  return (
    <div className="ios scroll-thin h-full overflow-y-auto px-4 pt-5 pb-12 md:pt-[66px]">
      <Content />
    </div>
  );
}

const normalize = (name: string) => name.toLowerCase().replace(/\.js$/, "");
const usedAt = (skill: string, jobs: Job[]) =>
  jobs.filter((job) => job.tech.some((item) => normalize(item) === normalize(skill)));

/** Technologies from the work history. Pick one to see the jobs it was used in. */
function Stack() {
  const { skills, jobs, ui, locale } = useContent();
  const items = skills.flatMap((area) => area.items).filter((item) => usedAt(item, jobs).length > 0);
  const [selected, setSelected] = useState(items[0]);
  const matches = usedAt(selected, jobs);

  return (
    <>
      <h3 className={heading}>{ui.stack}</h3>
      <p className="mt-1 text-[15px] text-muted">{ui.stackHint}</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={ui.technologies}>
        {items.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === selected}
            onClick={() => setSelected(item)}
            className="min-h-11 rounded-full bg-(--ios-row) px-4 text-[15px] font-medium aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {item}
          </button>
        ))}
      </div>
      <p className={groupLabel} role="status">
        {selected}: {matches.length} {matches.length === 1 ? ui.job : ui.jobs}
      </p>
      <ul className={group}>
        {matches.map((job) => (
          <li key={job.company} className="px-4 py-3">
            <p className="text-[17px] font-medium">{job.company}</p>
            <p className="text-[15px] text-muted">
              {formatMonth(job.start, locale, "short")} {ui.to}{" "}
              {job.end ? formatMonth(job.end, locale, "short") : ui.now}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

const themes: { value: Theme; label: keyof Ui }[] = [
  { value: "light", label: "day" },
  { value: "dark", label: "night" },
  { value: "auto", label: "auto" },
];

function SettingsApp() {
  const { ui, locale } = useContent();
  const theme = useTheme();
  return (
    <>
      <h3 className={heading}>{ui.settings}</h3>
      <p className={groupLabel} id="appearance-label">
        {ui.appearance}
      </p>
      <div className={group} role="group" aria-labelledby="appearance-label">
        {themes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={theme === value}
            onClick={() => setTheme(value)}
            className="flex min-h-13 w-full items-center justify-between px-4 text-left text-[17px] active:bg-(--ios-sep)"
          >
            {ui[label]}
            {theme === value && (
              <Check aria-hidden="true" className="size-5 text-(--ios-tint)" strokeWidth={2.6} />
            )}
          </button>
        ))}
      </div>
      <p className={groupLabel}>{ui.language}</p>
      <nav className={`${group} text-[17px]`} aria-label={ui.language}>
        <LanguageLinks current={locale} />
      </nav>
    </>
  );
}

function Cv() {
  const { person, jobs, about, ui, locale } = useContent();
  return (
    <>
      <h3 className={heading}>{person.name}</h3>
      <p className="text-[17px]">{person.role}</p>
      <a
        href={person.cv}
        download
        className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent text-[17px] font-semibold text-on-accent"
      >
        <Download aria-hidden="true" className="size-5" />
        {ui.downloadCv}
      </a>
      <p className={groupLabel}>{ui.experience}</p>
      <ul className={group}>
        {jobs.map((job) => (
          <li key={job.company} className="px-4 py-3">
            <p className="text-[17px] leading-snug font-medium">{job.role}</p>
            <p className="text-[15px]">{job.company}</p>
            <p className="text-[15px] text-muted">
              {formatMonth(job.start, locale)} {ui.to}{" "}
              {job.end ? formatMonth(job.end, locale) : ui.now}
            </p>
          </li>
        ))}
      </ul>
      <p className={groupLabel}>{ui.education}</p>
      <ul className={group}>
        {about.education.map((item) => (
          <li key={item.title} className="px-4 py-3">
            <p className="text-[17px] leading-snug font-medium">{item.title}</p>
            <p className="text-[15px] text-muted">{item.years}</p>
          </li>
        ))}
      </ul>
      <p className={groupLabel}>{ui.languages}</p>
      <ul className={group}>
        {about.languages.map((item) => (
          <li key={item.name} className="flex justify-between px-4 py-3 text-[17px]">
            {item.name}
            <span className="text-muted">{item.level}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function MailApp() {
  const { person, ui } = useContent();
  return (
    <>
      <h3 className={heading}>{ui.newMessage}</h3>
      <dl className={`mt-5 ${group} text-[17px]`}>
        <div className="flex gap-3 px-4 py-3">
          <dt className="text-muted">{ui.mailTo}</dt>
          <dd className="min-w-0 truncate">{person.email}</dd>
        </div>
        <div className="flex gap-3 px-4 py-3">
          <dt className="text-muted">{ui.subject}</dt>
          <dd>{ui.mailSubject}</dd>
        </div>
      </dl>
      <a
        href={`mailto:${person.email}?subject=${encodeURIComponent(ui.mailSubject)}`}
        className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-accent text-[17px] font-semibold text-on-accent"
      >
        {ui.writeMail}
      </a>
      <CopyEmail
        email={person.email}
        className="mt-3 min-h-12 w-full rounded-xl bg-(--ios-row) text-[17px] font-medium"
      />
    </>
  );
}
