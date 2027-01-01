"use client";

import { useEffect, useState } from "react";

const labels = {
  idle: "Copy email address",
  copied: "Copied",
  failed: "Could not copy. Select the address instead",
};

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [state, setState] = useState<keyof typeof labels>("idle");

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
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
