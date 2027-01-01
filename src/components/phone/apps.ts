import type { ClientContent } from "@/content/context";
import type { MobileApp } from "@/content/types";

/** Small apps that come with the phone. They show the CV, not projects. */
export const builtInApps = { stack: "stack", settings: "settings", cv: "cvShort", mail: "mail" } as const;

export type BuiltInId = keyof typeof builtInApps;

export type OpenApp =
  | { kind: "project"; id: string; name: string; app: MobileApp }
  | { kind: "built-in"; id: BuiltInId; name: string };

const isBuiltIn = (id: string): id is BuiltInId => id in builtInApps;

export function findApp(id: string | null, { mobileApps, ui }: ClientContent): OpenApp | null {
  if (id === null) return null;
  const app = mobileApps.find((item) => item.id === id);
  if (app) return { kind: "project", id: app.id, name: app.name, app };
  return isBuiltIn(id) ? { kind: "built-in", id, name: ui[builtInApps[id]] } : null;
}
