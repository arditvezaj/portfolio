"use client";

import { Smartphone } from "lucide-react";
import { useContent } from "@/content/context";

export const OPEN_EVENT = "phone:open";

/** Opens an app on the phone from anywhere on the page. */
export function OpenOnPhone({ appId, name }: { appId: string; name: string }) {
  const { ui } = useContent();
  return (
    <button
      type="button"
      aria-label={`${ui.openOnPhone}: ${name}`}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: appId }))}
      className="text-link inline-flex min-h-11 items-center gap-1.5 font-medium"
    >
      <Smartphone aria-hidden="true" className="size-4" />
      {ui.openOnPhone}
    </button>
  );
}
