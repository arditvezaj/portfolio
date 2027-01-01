"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";
import { CopyEmail } from "@/components/copy-email";
import { about, jobs, person, skills } from "@/content/site";
import { formatMonth, shortMonth } from "@/lib/dates";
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
const usedAt = (skill: string) =>
  jobs.filter((job) => job.tech.some((item) => normalize(item) === normalize(skill)));

/** Technologies from the work history. Pick one to see the jobs it was used in. */
function Stack() {
  const items = skills.flatMap((area) => area.items).filter((item) => usedAt(item).length > 0);
  const [selected, setSelected] = useState(items[0]);
  const matches = usedAt(selected);

  return (
    <>
      <h3 className={heading}>Stack</h3>
      <p className="mt-1 text-[15px] text-muted">Pick one to see where I used it.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Technologies">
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
        {selected}: {matches.length} {matches.length === 1 ? "job" : "jobs"}
      </p>
      <ul className={group}>
        {matches.map((job) => (
          <li key={job.company} className="px-4 py-3">
            <p className="text-[17px] font-medium">{job.company}</p>
            <p className="text-[15px] text-muted">
              {shortMonth(job.start)} to {job.end ? shortMonth(job.end) : "now"}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

const themes: { value: Theme; label: string }[] = [
  { value: "light", label: "Day" },
  { value: "dark", label: "Night" },
  { value: "auto", label: "Same as your device" },
];

function SettingsApp() {
  const theme = useTheme();
  return (
    <>
      <h3 className={heading}>Settings</h3>
      <p className={groupLabel} id="appearance-label">
        Appearance of this site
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
            {label}
            {theme === value && (
              <Check aria-hidden="true" className="size-5 text-(--ios-tint)" strokeWidth={2.6} />
            )}
          </button>
        ))}
      </div>
    </>
  );
}

function Cv() {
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
        Download CV
      </a>
      <p className={groupLabel}>Experience</p>
      <ul className={group}>
        {jobs.map((job) => (
          <li key={job.company} className="px-4 py-3">
            <p className="text-[17px] leading-snug font-medium">{job.role}</p>
            <p className="text-[15px]">{job.company}</p>
            <p className="text-[15px] text-muted">
              {formatMonth(job.start)} to {job.end ? formatMonth(job.end) : "now"}
            </p>
          </li>
        ))}
      </ul>
      <p className={groupLabel}>Education</p>
      <ul className={group}>
        {about.education.map((item) => (
          <li key={item.title} className="px-4 py-3">
            <p className="text-[17px] leading-snug font-medium">{item.title}</p>
            <p className="text-[15px] text-muted">{item.years}</p>
          </li>
        ))}
      </ul>
      <p className={groupLabel}>Languages</p>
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
  return (
    <>
      <h3 className={heading}>New message</h3>
      <dl className={`mt-5 ${group} text-[17px]`}>
        <div className="flex gap-3 px-4 py-3">
          <dt className="text-muted">To</dt>
          <dd className="min-w-0 truncate">{person.email}</dd>
        </div>
        <div className="flex gap-3 px-4 py-3">
          <dt className="text-muted">Subject</dt>
          <dd>Interview</dd>
        </div>
      </dl>
      <a
        href={`mailto:${person.email}?subject=Interview`}
        className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-accent text-[17px] font-semibold text-on-accent"
      >
        Write in your mail app
      </a>
      <CopyEmail
        email={person.email}
        className="mt-3 min-h-12 w-full rounded-xl bg-(--ios-row) text-[17px] font-medium"
      />
    </>
  );
}
