import { mobileApps } from "@/content/site";
import type { MobileApp } from "@/content/types";

/** Small apps that come with the phone. They show the CV, not projects. */
export const builtInApps = [
  { id: "stack", name: "Stack" },
  { id: "settings", name: "Settings" },
  { id: "cv", name: "CV" },
  { id: "mail", name: "Mail" },
] as const;

export type BuiltInId = (typeof builtInApps)[number]["id"];

export type OpenApp =
  | { kind: "project"; id: string; name: string; app: MobileApp }
  | { kind: "built-in"; id: BuiltInId; name: string };

export function findApp(id: string | null): OpenApp | null {
  const app = mobileApps.find((item) => item.id === id);
  if (app) return { kind: "project", id: app.id, name: app.name, app };
  const builtIn = builtInApps.find((item) => item.id === id);
  return builtIn ? { kind: "built-in", ...builtIn } : null;
}
