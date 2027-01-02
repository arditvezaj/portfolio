"use client";

import Script from "next/script";
import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { Landscape } from "@/components/landscape";
import { useContent } from "@/content/context";
import { fill } from "@/content/ui";
import { prefersReducedMotion, useClock } from "@/lib/browser";
import type { OpenApp } from "./apps";
import { BuiltInApp } from "./built-in-app";
import { HomeScreen } from "./home-screen";
import { ProjectPreview } from "./project-preview";

const SPRING = "cubic-bezier(0.2, 0.9, 0.25, 1)";

export type PhoneHandle = { goHome: () => void };

/**
 * The iPhone. `open` is the app on screen and lives in the parent, because the
 * page next to the phone follows it. From 768px up apps open in here; below
 * that only the home screen is used and AppSheet shows the app.
 */
export function Phone({
  open,
  inline,
  onOpen,
  onClosed,
  ref,
}: {
  open: OpenApp | null;
  inline: boolean;
  onOpen: (id: string) => void;
  onClosed: () => void;
  ref: Ref<PhoneHandle>;
}) {
  const { ui } = useContent();
  const screen = useRef<HTMLDivElement>(null);
  const appWindow = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const drag = useRef<{ startY: number; lift: number } | null>(null);
  const shown = inline ? open : null;
  const openId = shown?.id;

  /** Where the app window sits when it is shrunk down onto its icon. */
  const iconFrame = useCallback((id: string): Keyframe => {
    const icon = screen.current?.querySelector(`[data-icon="${id}"] .app-icon`);
    if (!icon || !screen.current) return { opacity: 0 };
    const from = icon.getBoundingClientRect();
    const to = screen.current.getBoundingClientRect();
    const x = ((from.left - to.left) / to.width) * 100;
    const y = ((from.top - to.top) / to.height) * 100;
    return {
      transform: `translate(${x}%, ${y}%) scale(${from.width / to.width}, ${from.height / to.height})`,
      borderRadius: "120px",
      opacity: 0.2,
    };
  }, []);

  useEffect(() => {
    const node = appWindow.current;
    if (!openId || !node) return;
    closing.current = false;
    node.focus({ preventScroll: true });
    if (!prefersReducedMotion()) {
      node.animate([iconFrame(openId), { transform: "none", borderRadius: "56px", opacity: 1 }], {
        duration: 380,
        easing: SPRING,
      });
    }
  }, [openId, iconFrame]);

  const goHome = useCallback(async () => {
    const node = appWindow.current;
    if (!openId || !node || closing.current) return;
    closing.current = true;
    if (!prefersReducedMotion()) {
      await node
        .animate([{ transform: getComputedStyle(node).transform }, iconFrame(openId)], {
          duration: 260,
          easing: "cubic-bezier(0.4, 0, 0.6, 1)",
          fill: "forwards",
        })
        .finished.catch(() => undefined);
    }
    onClosed();
  }, [openId, iconFrame, onClosed]);

  useImperativeHandle(ref, () => ({ goHome }), [goHome]);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") void goHome();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openId, goHome]);

  // Swipe up from the home bar: the app follows the finger, then goes home.
  const onPointerMove = (event: React.PointerEvent) => {
    const node = appWindow.current;
    if (!drag.current || !node) return;
    const lift = Math.max(0, drag.current.startY - event.clientY);
    drag.current.lift = lift;
    node.style.transform = `translateY(${-lift * 0.5}px) scale(${1 - Math.min(lift / 900, 0.4)})`;
  };
  const onPointerEnd = () => {
    const node = appWindow.current;
    const lift = drag.current?.lift ?? 0;
    drag.current = null;
    if (!node || lift < 6) return; // A plain tap is handled by onClick.
    if (lift > 50) {
      void goHome();
    } else {
      const from = node.style.transform;
      node.style.transform = "";
      node.animate([{ transform: from }, { transform: "none" }], { duration: 200, easing: SPRING });
    }
  };

  return (
    <div className="phone-slot">
      {inline && <Script src="/apps/phone-scroll.js" strategy="lazyOnload" />}
      <div className="phone md:rim">
        <SideButtons />
        <div ref={screen} className="phone-screen" data-drag-scroll>
          <Landscape x={150} width={470} />
          <HomeScreen hidden={shown !== null} onOpen={onOpen} />
          {shown && (
            <div
              ref={appWindow}
              key={shown.id}
              tabIndex={-1}
              role="region"
              aria-label={fill(ui.openOnThePhone, shown.name)}
              className="absolute inset-0 origin-top-left overflow-hidden rounded-[56px] bg-ground outline-none"
            >
              {shown.kind === "project" ? (
                <ProjectPreview app={shown.app} onEscape={() => void goHome()} />
              ) : (
                <BuiltInApp id={shown.id} />
              )}
            </div>
          )}
          <StatusBar
            className={
              shown === null
                ? "home-ink"
                : shown.kind === "project" && shown.app.preview.kind !== "summary"
                  ? "text-(--app-top-ink,#10181b)"
                  : "text-ink"
            }
          />
          {shown && (
            <button
              type="button"
              aria-label={ui.goHome}
              className={`phone-only absolute bottom-0 left-1/2 z-10 h-7 w-[210px] -translate-x-1/2 touch-none rounded-full ${
                shown.kind === "project" && shown.app.preview.kind !== "summary"
                  ? "text-(--app-bottom-ink,#10181b)"
                  : "text-ink"
              }`}
              onClick={() => void goHome()}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = { startY: event.clientY, lift: 0 };
              }}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
            >
              <span className="mx-auto mt-2 block h-[5px] w-[140px] rounded-full bg-current" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SideButtons() {
  const button = "phone-only rim absolute w-[4px] rounded-[2px]";
  return (
    <div aria-hidden="true">
      <span className={`${button} top-[150px] -left-[3px] h-[32px]`} />
      <span className={`${button} top-[212px] -left-[3px] h-[62px]`} />
      <span className={`${button} top-[290px] -left-[3px] h-[62px]`} />
      <span className={`${button} top-[236px] -right-[3px] h-[98px]`} />
    </div>
  );
}

function StatusBar({ className }: { className: string }) {
  const { person } = useContent();
  const time = useClock(person.timeZone);
  return (
    <div
      aria-hidden="true"
      className={`phone-only pointer-events-none absolute inset-x-0 top-0 z-10 h-[54px] text-[17px] font-semibold ${className}`}
    >
      <span className="absolute top-[19px] left-0 w-[134px] text-center leading-none tabular-nums">
        {time}
      </span>
      <span className="absolute top-[11px] left-1/2 h-[36px] w-[124px] -translate-x-1/2 rounded-full bg-black" />
      <svg
        viewBox="0 0 78 13"
        className="absolute top-[21px] right-[32px] h-[13px] w-[78px]"
        fill="currentColor"
      >
        <rect x="0" y="8" width="3" height="4.5" rx="1" />
        <rect x="5" y="5.5" width="3" height="7" rx="1" />
        <rect x="10" y="3" width="3" height="9.500" rx="1" />
        <rect x="15" y="0.500" width="3" height="12" rx="1" />
        <path d="M33 2.600c2.300 0 4.400.9 6 2.400l1.100-1.200A10.300 10.300 0 0 0 33 1a10.300 10.300 0 0 0-7.100 2.800L27 5a8.700 8.700 0 0 1 6-2.400zm0 3.700c1.300 0 2.500.5 3.400 1.300l1.200-1.200A6.600 6.600 0 0 0 33 4.600c-1.800 0-3.400.7-4.600 1.800l1.200 1.200A5 5 0 0 1 33 6.300zm2 2.900A3 3 0 0 0 33 8.400a3 3 0 0 0-2 .8l2 2.100z" />
        <rect x="47.500" y="0.700" width="25" height="11.600" rx="3.600" fill="none" stroke="currentColor" opacity=".4" />
        <rect x="49.200" y="2.400" width="21.600" height="8.200" rx="2.200" />
        <path d="M74 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2z" opacity=".5" />
      </svg>
    </div>
  );
}
