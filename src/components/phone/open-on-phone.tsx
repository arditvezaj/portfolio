"use client";

import { Smartphone } from "lucide-react";

export const OPEN_EVENT = "phone:open";

/** Opens an app on the phone from anywhere on the page. */
export function OpenOnPhone({ appId, name }: { appId: string; name: string }) {
  return (
    <button
      type="button"
      aria-label={`Open on the phone: ${name}`}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: appId }))}
      className="text-link inline-flex min-h-11 items-center gap-1.5 font-medium"
    >
      <Smartphone aria-hidden="true" className="size-4" />
      Open on the phone
    </button>
  );
}
