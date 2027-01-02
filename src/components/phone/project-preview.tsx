"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Placeholder } from "@/components/ui/placeholder";
import { useContent } from "@/content/context";
import type { AppScreen, MobileApp, PhonePreview } from "@/content/types";
import { fill } from "@/content/ui";

type PreviewOf<K extends PhonePreview["kind"]> = Extract<PhonePreview, { kind: K }>;

/** Shows the best preview an app has. The content file decides which one. */
export function ProjectPreview({ app, onEscape }: { app: MobileApp; onEscape: () => void }) {
  const { preview } = app;
  const { ui } = useContent();
  switch (preview.kind) {
    case "live":
      return <LivePreview app={app} preview={preview} onEscape={onEscape} />;
    case "screens":
      return <ScreensPreview app={app} preview={preview} />;
    case "recording":
      return (
        <div className="flex h-full items-center" style={{ background: preview.background }}>
          <video
            className="h-full w-full object-contain"
            src={preview.src}
            poster={preview.poster}
            controls
            playsInline
            muted
            preload="metadata"
            aria-label={fill(ui.recordingOf, app.name)}
          />
        </div>
      );
    case "summary":
      return <SummaryPreview app={app} preview={preview} />;
  }
}

/** Dark or white, whichever reads better on a #rrggbb or rgb() color. */
function inkOn(color: string) {
  const [r, g, b] = color.startsWith("#")
    ? [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16))
    : (color.match(/\d+/g) ?? []).map(Number);
  return 0.299 * r + 0.587 * g + 0.114 * b > 140 ? "#10181b" : "#ffffff";
}

function LivePreview({
  app,
  preview,
  onEscape,
}: {
  app: MobileApp;
  preview: PreviewOf<"live">;
  onEscape: () => void;
}) {
  const { ui } = useContent();
  const [ready, setReady] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<string>();
  const { followsColors } = preview;

  useEffect(() => {
    const app = ready && followsColors && frame.current?.querySelector("iframe")?.contentDocument;
    const phone = frame.current?.closest<HTMLElement>(".phone-screen");
    if (!app || !phone) return;
    const follow = () => {
      const color = app.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content;
      if (!color) return;
      setTop(color);
      phone.style.setProperty("--app-top-ink", inkOn(color));
      phone.style.setProperty("--app-bottom-ink", inkOn(getComputedStyle(app.body).backgroundColor));
    };
    follow();
    const observer = new MutationObserver(follow);
    observer.observe(app.head, { childList: true, subtree: true, attributeFilter: ["content"] });
    observer.observe(app.body, { attributeFilter: ["style"] });
    return () => {
      observer.disconnect();
      phone.style.removeProperty("--app-top-ink");
      phone.style.removeProperty("--app-bottom-ink");
    };
  }, [ready, followsColors]);

  return (
    <div
      ref={frame}
      className={`relative h-full md:pt-[54px] ${preview.clearHomeBar ? "md:pb-5" : ""}`}
      style={{ background: top ?? preview.background }}
    >
      {!ready && (
        <p role="status" className="absolute inset-0 grid place-items-center text-[15px] text-[#3c4a52]">
          {fill(ui.starting, app.name)}
        </p>
      )}
      <iframe
        src={preview.src}
        title={fill(ui.runningLive, app.name)}
        className="relative h-full w-full border-0"
        onLoad={(event) => {
          setReady(true);
          // Key presses inside the frame don't reach the page on their own.
          // Capture, because text fields in the app stop them from bubbling.
          try {
            event.currentTarget.contentWindow?.addEventListener(
              "keydown",
              (key) => {
                if (key.key === "Escape") onEscape();
              },
              true,
            );
          } catch {
            // Another origin: the home bar still closes the app.
          }
        }}
      />
    </div>
  );
}

type Region = { from: number; to: number };

/** One slice of a screenshot, with the tap areas inside it. */
function Slice({
  screen,
  region,
  onOpen,
}: {
  screen: AppScreen;
  region: Region;
  onOpen: (id: string) => void;
}) {
  const points = (value: number) => `calc(${value} * var(--pt))`;
  return (
    <div className="relative overflow-hidden" style={{ height: points(region.to - region.from) }}>
      <Image
        src={screen.src}
        alt=""
        width={393}
        height={screen.height}
        sizes="(min-width: 768px) 400px, 100vw"
        loading="eager"
        draggable={false}
        className="absolute left-0 w-full max-w-none"
        style={{ top: points(-region.from), height: points(screen.height) }}
      />
      {screen.hotspots
        .filter((spot) => spot.y >= region.from && spot.y < region.to)
        .map((spot) => (
          <button
            key={`${spot.to}-${spot.label}`}
            type="button"
            className="hotspot"
            aria-label={spot.label}
            style={{
              left: points(spot.x),
              top: points(spot.y - region.from),
              width: points(spot.w),
              height: points(spot.h),
            }}
            onClick={() => onOpen(spot.to)}
          />
        ))}
    </div>
  );
}

/** Real screenshots that behave like the app: bars stay, content scrolls, buttons open the next screen. */
function ScreensPreview({ app, preview }: { app: MobileApp; preview: PreviewOf<"screens"> }) {
  const [current, setCurrent] = useState(preview.start);
  const [hint, setHint] = useState(true);
  const area = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  /** Where each screen was scrolled to, so going back returns to the same place. */
  const places = useRef<Record<string, number>>({});
  /** The screens that led to this one. */
  const trail = useRef<string[]>([]);
  const moved = useRef(false);
  const screen = preview.screens.find((item) => item.id === current) ?? preview.screens[0];
  const { top = 0, bottom = 0, height } = screen;
  const end = height - bottom;

  // Tap areas show briefly at the start, and again after a tap that misses.
  useEffect(() => {
    if (!hint) return;
    const timer = setTimeout(() => setHint(false), 1400);
    return () => clearTimeout(timer);
  }, [hint]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: places.current[current] ?? 0 });
    if (moved.current) {
      area.current?.querySelector<HTMLElement>(".hotspot")?.focus({ preventScroll: true });
    }
  }, [current]);

  // The next pictures load ahead, so a tap never shows an empty screen.
  const next = preview.screens.filter((item) => screen.hotspots.some((spot) => spot.to === item.id));

  const open = (to: string) => {
    const steps = trail.current;
    const id = to === "back" ? (steps.at(-1) ?? preview.start) : to;
    places.current[current] = scroller.current?.scrollTop ?? 0;
    moved.current = true;
    // Returning to a screen on the way here goes back to it instead of adding it again.
    const before = steps.lastIndexOf(id);
    trail.current = before === -1 ? [...steps, current] : steps.slice(0, before);
    setCurrent(id);
  };

  return (
    <div
      className={`h-full md:pt-[54px] ${screen.dark ? "dark-screen" : ""}`}
      style={screen.dark ? undefined : { background: preview.background }}
    >
      <div
        ref={area}
        className="screens"
        data-hint={hint}
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest(".hotspot")) setHint(true);
        }}
      >
        {top > 0 && <Slice screen={screen} region={{ from: 0, to: top }} onOpen={open} />}
        <div ref={scroller} className="screens-scroll">
          <Slice key={screen.id} screen={screen} region={{ from: top, to: end }} onOpen={open} />
        </div>
        {bottom > 0 && <Slice screen={screen} region={{ from: end, to: height }} onOpen={open} />}
        <div hidden>
          {next.map((item) => (
            <Image
              key={item.id}
              src={item.src}
              alt=""
              width={393}
              height={item.height}
              sizes="(min-width: 768px) 400px, 100vw"
              loading="eager"
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          {app.name}: {screen.alt}
        </p>
      </div>
    </div>
  );
}

function SummaryPreview({ app, preview }: { app: MobileApp; preview: PreviewOf<"summary"> }) {
  const { ui } = useContent();
  const [topic, setTopic] = useState<number | null>(null);
  const open = topic === null ? null : preview.topics[topic];

  return (
    <div className="ios scroll-thin h-full overflow-y-auto px-4 pt-4 pb-12 md:pt-[62px]">
      {open ? (
        <>
          <button
            type="button"
            autoFocus
            onClick={() => setTopic(null)}
            className="-ml-2 flex min-h-11 items-center text-[17px] text-(--ios-tint)"
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
            {app.name}
          </button>
          <h3 className="mt-2 text-[28px] leading-tight font-bold">{open.title}</h3>
          <p className="mt-3 text-[17px]">{open.text}</p>
          <ul className="mt-6 divide-y divide-(--ios-sep) rounded-xl bg-(--ios-row) px-4">
            {open.tech.map((item) => (
              <li key={item} className="py-3 text-[17px]">
                {item}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3 className="mt-6 text-[34px] leading-tight font-bold">{app.name}</h3>
          <p className="mt-2 text-[15px] text-muted">
            {ui.threeParts}
          </p>
          <ul className="mt-5 divide-y divide-(--ios-sep) overflow-hidden rounded-xl bg-(--ios-row)">
            {preview.topics.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => setTopic(index)}
                  className="flex min-h-14 w-full items-center justify-between px-4 text-left text-[17px] active:bg-(--ios-sep)"
                >
                  {item.title}
                  <ChevronRight aria-hidden="true" className="size-5 text-muted" />
                </button>
              </li>
            ))}
          </ul>
          <Placeholder value={preview.missing} className="mt-6 w-full p-4! text-[15px]" />
        </>
      )}
    </div>
  );
}
