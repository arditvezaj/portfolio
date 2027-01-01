"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/content/context";

const labels = { idle: "copyEmail", copied: "copied", failed: "copyFailed" } as const;

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [state, setState] = useState<keyof typeof labels>("idle");
  const { ui } = useContent();

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setState("copied");
        } catch {
          setState("failed");
        }
      }}
    >
      <span aria-live="polite">{ui[labels[state]]}</span>
    </button>
  );
}
