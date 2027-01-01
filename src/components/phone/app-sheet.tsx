"use client";

import { ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useContent } from "@/content/context";
import type { OpenApp } from "./apps";
import { BuiltInApp } from "./built-in-app";
import { ProjectDetails } from "./project-details";
import { ProjectPreview } from "./project-preview";

/**
 * Small screens: the app takes over the visitor's own phone instead of running
 * inside a drawing of one.
 */
export function AppSheet({ open, onClose }: { open: OpenApp; onClose: () => void }) {
  const { ui } = useContent();
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"app" | "about">("app");

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="sheet" aria-label={open.name} onClose={onClose}>
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)]">
        <div className="flex items-center justify-between gap-2 border-b border-line px-2 py-1.5">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex min-h-11 items-center rounded-full pr-3 font-medium"
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
            {ui.home}
          </button>
          {open.kind === "project" && (
            <div className="flex rounded-full bg-panel p-1" role="group" aria-label={ui.view}>
              {(["app", "about"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={view === item}
                  onClick={() => setView(item)}
                  className="min-h-9 rounded-full px-4 text-[15px] font-semibold aria-pressed:bg-accent aria-pressed:text-on-accent"
                >
                  {ui[item]}
                </button>
              ))}
            </div>
          )}
        </div>
        {open.kind === "built-in" ? (
          <BuiltInApp id={open.id} />
        ) : (
          <>
            <div hidden={view !== "app"} className="min-h-0">
              <ProjectPreview app={open.app} onEscape={() => dialog.current?.close()} />
            </div>
            {view === "about" && (
              <div className="overflow-y-auto px-4 py-6">
                <h2 className="display mb-4 text-4xl">{open.app.title ?? open.name}</h2>
                <ProjectDetails app={open.app} />
              </div>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
