"use client";

import { createContext, use } from "react";
import type { Content } from "./index";

/** What the interactive parts need. The rest of the page renders on the server. */
export type ClientContent = Pick<
  Content,
  "locale" | "ui" | "person" | "nav" | "mobileApps" | "webApps" | "jobs" | "skills" | "about"
>;

const ContentContext = createContext<ClientContent | null>(null);

export function ContentProvider({
  value,
  children,
}: {
  value: ClientContent;
  children: React.ReactNode;
}) {
  return <ContentContext value={value}>{children}</ContentContext>;
}

/** The content in the language of the page, for client components. */
export function useContent(): ClientContent {
  const content = use(ContentContext);
  if (!content) throw new Error("useContent needs a ContentProvider above it");
  return content;
}
