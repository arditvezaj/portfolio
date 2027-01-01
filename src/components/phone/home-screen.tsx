"use client";

import { useContent } from "@/content/context";
import { useClock } from "@/lib/browser";
import { formatMonth } from "@/lib/dates";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { BuiltInIcon, GlyphIcon, ProjectIcon } from "./app-icon";
import { builtInApps, type BuiltInId } from "./apps";

const itemStyles =
  "flex w-full flex-col items-center gap-1 rounded-2xl transition-transform active:scale-90";

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** Arrow keys move to the closest icon in that direction. */
function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
  const direction = arrows[event.key];
  const from = (event.target as HTMLElement).closest("[data-icon]");
  if (!direction || !from) return;
  const center = (el: Element) => {
    const box = el.getBoundingClientRect();
    return [box.x + box.width / 2, box.y + box.height / 2];
  };
  const [x, y] = center(from);
  const [dx, dy] = direction;
  let best: { el: HTMLElement; cost: number } | null = null;
  for (const el of event.currentTarget.querySelectorAll<HTMLElement>("[data-icon]")) {
    const [ex, ey] = center(el);
    const along = (ex - x) * dx + (ey - y) * dy;
    const across = Math.abs((ex - x) * dy) + Math.abs((ey - y) * dx);
    if (along < 4) continue;
    const cost = along + across * 3;
    if (!best || cost < best.cost) best = { el, cost };
  }
  event.preventDefault();
  best?.el.focus();
}

export function HomeScreen({
  hidden,
  onOpen,
}: {
  hidden: boolean;
  onOpen: (id: string) => void;
}) {
  const { jobs, mobileApps, person, ui, locale } = useContent();
  const time = useClock(person.timeZone);
  const currentJob = jobs[0];

  const open = (id: string) => () => onOpen(id);

  const builtInButton = (id: BuiltInId, showName: boolean) => {
    const name = ui[builtInApps[id]];
    return (
      <button
        type="button"
        data-icon={id}
        onClick={open(id)}
        className={itemStyles}
        aria-label={showName ? undefined : name}
      >
        <BuiltInIcon id={id} />
        {showName && <span className="text-xs font-medium whitespace-nowrap">{name}</span>}
      </button>
    );
  };

  return (
    <div
      inert={hidden}
      onKeyDown={moveFocus}
      className="home-ink relative flex flex-col gap-6 px-4 pt-5 pb-4 md:absolute md:inset-0 md:px-6 md:pt-[70px] md:pb-[22px]"
      role="group"
      aria-label={ui.homeScreen}
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="glass flex aspect-square flex-col justify-between rounded-[24px] p-4">
          <div>
            <p className="text-[13px] font-medium opacity-80">{ui.worksAt}</p>
            <p className="text-xl leading-tight font-bold">
              {currentJob.company.replace(/ L\.L\.C\.$/, "")}
            </p>
          </div>
          <p className="text-[13px] leading-snug">
            {currentJob.role}
            <br />
            {ui.since} {formatMonth(currentJob.start, locale)}
          </p>
        </div>
        <div className="glass flex aspect-square flex-col justify-between rounded-[24px] p-4">
          <div>
            <p className="text-[13px] font-medium opacity-80">{ui.localTime}</p>
            <p className="text-[38px] leading-none font-semibold tracking-tight tabular-nums">
              {time || "\u00a0"}
            </p>
          </div>
          <p className="text-[13px] leading-snug">{ui.openToRoles}</p>
        </div>
      </div>

      <ul className="grid grid-cols-4 gap-x-2 gap-y-6">
        {mobileApps.map((app) => (
          <li key={app.id}>
            <button type="button" data-icon={app.id} onClick={open(app.id)} className={itemStyles}>
              <ProjectIcon icon={app.icon} />
              <span className="max-w-full truncate text-xs font-medium">{app.name}</span>
            </button>
          </li>
        ))}
        <li>{builtInButton("stack", true)}</li>
        <li>{builtInButton("settings", true)}</li>
      </ul>

      <ul className="glass mt-10 grid grid-cols-4 rounded-[30px] px-2 py-3.5 md:mt-auto md:-mx-2.5">
        <li>{builtInButton("mail", false)}</li>
        <li>{builtInButton("cv", false)}</li>
        <li>
          <a
            data-icon="linkedin"
            href={person.linkedin.href}
            target="_blank"
            rel="noreferrer"
            className={itemStyles}
            aria-label={`LinkedIn ${ui.newTab}`}
          >
            <GlyphIcon background="#0a66c2">
              <LinkedInIcon className="size-7" />
            </GlyphIcon>
          </a>
        </li>
        <li>
          <a
            data-icon="github"
            href={person.github.href}
            target="_blank"
            rel="noreferrer"
            className={itemStyles}
            aria-label={`GitHub ${ui.newTab}`}
          >
            <GlyphIcon background="#1f2328">
              <GitHubIcon className="size-8" />
            </GlyphIcon>
          </a>
        </li>
      </ul>
    </div>
  );
}
