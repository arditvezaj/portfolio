"use client";

import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useContent } from "@/content/context";
import { fill } from "@/content/ui";
import { useMediaQuery } from "@/lib/browser";
import { AppSheet } from "./app-sheet";
import { findApp } from "./apps";
import { Phone, type PhoneHandle } from "./phone";
import { OPEN_EVENT } from "./open-on-phone";
import { ProjectDetails } from "./project-details";

/**
 * The phone drives this part of the page. Its home screen shows the intro;
 * opening a project swaps the intro for that project.
 */
export function PhoneStage({ intro }: { intro: React.ReactNode }) {
  const content = useContent();
  const { ui } = content;
  const [openId, setOpenId] = useState<string | null>(null);
  const inline = useMediaQuery("(min-width: 768px)", true);
  const phone = useRef<PhoneHandle>(null);
  const stage = useRef<HTMLElement>(null);
  const lastOpen = useRef<string | null>(null);
  const open = findApp(openId, content);
  const project = inline && open?.kind === "project" ? open.app : null;

  const openApp = useCallback((id: string) => {
    lastOpen.current = id;
    setOpenId(id);
  }, []);

  // Buttons further down the page can open an app too.
  useEffect(() => {
    const onRequest = (event: Event) => {
      stage.current?.scrollIntoView();
      openApp((event as CustomEvent<string>).detail);
    };
    window.addEventListener(OPEN_EVENT, onRequest);
    return () => window.removeEventListener(OPEN_EVENT, onRequest);
  }, [openApp]);
  const closed = useCallback(() => setOpenId(null), []);

  // Back on the home screen, focus returns to the icon that was opened.
  useEffect(() => {
    if (openId !== null || lastOpen.current === null) return;
    stage.current
      ?.querySelector<HTMLElement>(`[data-icon="${lastOpen.current}"]`)
      ?.focus({ preventScroll: true });
    lastOpen.current = null;
  }, [openId]);

  return (
    <section
      ref={stage}
      aria-label={ui.phoneRegion}
      className="wrap grid scroll-mt-16 items-center gap-x-10 gap-y-10 pt-6 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:pt-8 md:pb-24 lg:gap-x-20"
    >
      <div className="grid">
        <div
          className={`col-start-1 row-start-1 self-center ${project ? "invisible" : ""}`}
          inert={project !== null}
        >
          {intro}
        </div>
        {project && (
          <div key={project.id} className="col-start-1 row-start-1 self-center">
            <button
              type="button"
              onClick={() => phone.current?.goHome()}
              className="text-link mb-6 inline-flex min-h-11 items-center gap-2 font-medium"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              {ui.closeApp}
            </button>
            <h2 className="display mb-5 text-[clamp(2.5rem,5vw,4.5rem)]">{project.title ?? project.name}</h2>
            <ProjectDetails app={project} />
          </div>
        )}
      </div>

      <div className="md:justify-self-end" id="phone">
        <Phone ref={phone} open={open} inline={inline} onOpen={openApp} onClosed={closed} />
        <p className="mt-5 max-w-[22rem] text-center text-[0.95rem] text-muted max-md:mx-auto md:w-0 md:max-w-none md:min-w-full">
          <span className="md:hidden">{ui.hintSmall}</span>
          <span className="max-md:hidden">
            {open ? ui.hintOpen : ui.hintHome}
          </span>
        </p>
      </div>

      {open && !inline && <AppSheet key={open.id} open={open} onClose={closed} />}
      <p className="sr-only" role="status">
        {open ? fill(ui.isOpen, open.name) : ""}
      </p>
    </section>
  );
}
