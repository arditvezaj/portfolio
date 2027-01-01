"use client";

import { useContent } from "@/content/context";
import { isTodo, type Text, type Todo } from "@/content/types";

/** A gap the owner still has to fill. Deliberately easy to spot. */
export function Placeholder({ value, className = "" }: { value: Todo; className?: string }) {
  const { ui } = useContent();
  return (
    <span
      className={`inline-block rounded-md border-2 border-dashed border-muted px-2 py-0.5 text-[0.94em] text-muted ${className}`}
    >
      {ui.placeholder}: {value.todo}
    </span>
  );
}

export function Copy({ children }: { children: Text }) {
  return isTodo(children) ? <Placeholder value={children} /> : <>{children}</>;
}
