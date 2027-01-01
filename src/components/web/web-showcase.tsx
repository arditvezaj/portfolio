"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Landscape } from "@/components/landscape";
import { LinkRow } from "@/components/ui/links";
import { Copy } from "@/components/ui/placeholder";
import { useContent } from "@/content/context";
import type { WebApp } from "@/content/types";
import { fill } from "@/content/ui";

/** Web projects as tabs of one browser window, made from the phone's hardware. */
export function WebShowcase() {
  const { webApps, ui } = useContent();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const app = webApps[selected];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = webApps.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="relative isolate overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem]">
      <Landscape x={700} width={1500} top={120} />
      <div className="p-2.5 pt-6 sm:p-6 md:p-10 lg:px-14">
        <div className="rim rounded-[1.25rem] p-[5px] shadow-[0_40px_70px_-28px_rgb(6_22_27/0.6)] md:rounded-[1.6rem] md:p-[7px]">
          <div className="overflow-hidden rounded-[0.95rem] bg-panel md:rounded-[1.2rem]">
            <div
              role="tablist"
              aria-label={ui.webProjects}
              onKeyDown={onKeyDown}
              className="scroll-thin flex gap-1 overflow-x-auto bg-line/60 px-2 pt-2"
            >
              {webApps.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={index === selected}
                  aria-controls="web-panel"
                  tabIndex={index === selected ? 0 : -1}
                  onClick={() => setSelected(index)}
                  className="flex min-h-11 shrink-0 items-center gap-2 rounded-t-xl px-3.5 text-[0.95rem] font-medium -outline-offset-3 aria-selected:bg-panel aria-selected:font-semibold"
                >
                  <Image src={item.icon} alt="" width={20} height={20} className="rounded-[5px]" />
                  {item.name}
                </button>
              ))}
            </div>
            <div id="web-panel" role="tabpanel" aria-labelledby={`tab-${app.id}`}>
              <BrowserPage key={app.id} app={app} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserPage({ app }: { app: WebApp }) {
  const { preview } = app;
  const { ui } = useContent();
  const [page, setPage] = useState(0);
  const [ready, setReady] = useState(false);

  return (
    <>
      {preview.kind === "pages" ? (
        <div
          role="group"
          aria-label={fill(ui.pagesOf, preview.address)}
          className="scroll-thin flex gap-1 overflow-x-auto px-2 py-2"
        >
          {preview.pages.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === page}
              onClick={() => setPage(index)}
              className="min-h-11 shrink-0 rounded-full px-4 text-[0.95rem] font-medium -outline-offset-3 aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : (
        <p className="truncate px-5 py-3.5 text-[0.95rem] text-muted">{preview.src}</p>
      )}

      {preview.kind === "pages" ? (
        // On small screens the page keeps a readable size and scrolls sideways.
        <div
          className="scroll-thin overflow-x-auto border-y border-line -outline-offset-3"
          tabIndex={0}
          role="region"
          aria-label={`${preview.address}, ${preview.pages[page].label}`}
        >
          <Image
            key={preview.pages[page].src}
            src={preview.pages[page].src}
            alt={preview.pages[page].alt}
            width={1920}
            height={1200}
            quality={85}
            sizes="(min-width: 1312px) 1180px, (min-width: 768px) 90vw, 760px"
            className="w-[47.5rem] max-w-none md:w-full"
          />
        </div>
      ) : (
        <div className="relative h-[34rem] border-y border-line bg-white md:h-auto md:aspect-[1280/800]">
          {!ready && (
            <p role="status" className="absolute inset-0 grid place-items-center text-[#3c4a52]">
              {ui.loadingSite}
            </p>
          )}
          <iframe
            src={preview.src}
            title={fill(ui.liveSite, app.name)}
            className="relative h-full w-full border-0"
            onLoad={() => setReady(true)}
          />
        </div>
      )}

      <div className="grid gap-x-12 gap-y-5 p-5 md:grid-cols-[1.4fr_1fr] md:p-8">
        <div>
          <h3 className="title text-2xl">{app.name}</h3>
          <p className="mt-2 max-w-[40rem]">{app.summary}</p>
          <p className="mt-3 text-[0.95rem] text-muted">{app.previewNote}</p>
        </div>
        <div>
          <dl className="grid gap-3">
            <div>
              <dt className="text-sm font-semibold text-muted">{ui.myRole}</dt>
              <dd>
                <Copy>{app.role}</Copy>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">{ui.builtWith}</dt>
              <dd>{app.tech.join(", ")}</dd>
            </div>
          </dl>
          <LinkRow links={app.links} className="mt-2" />
        </div>
      </div>
    </>
  );
}
