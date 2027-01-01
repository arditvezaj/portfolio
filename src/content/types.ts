/** Something the owner still has to provide. Rendered as a marked placeholder. */
export type Todo = { todo: string };
export type Text = string | Todo;

export const todo = (what: string): Todo => ({ todo: what });
export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export type Link = { label: string; href: string };

/** A tap area on a screenshot, in percent of the image. */
export type Hotspot = {
  label: string;
  to: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type AppScreen = {
  id: string;
  /** Describes the screen for people who can't see it. */
  alt: string;
  src: string;
  hotspots: Hotspot[];
};

/**
 * What runs inside the phone, best option first:
 * live web build, real screenshots, recording, or a written summary.
 */
export type PhonePreview =
  | { kind: "live"; src: string; background: string }
  | { kind: "screens"; start: string; screens: AppScreen[] }
  | { kind: "recording"; src: string; poster?: string; background: string }
  | {
      kind: "summary";
      missing: Todo;
      topics: { title: string; text: string; tech: string[] }[];
    };

/** Icons are PNG files, because the link preview image can only draw those. */
export type AppIcon = { src: string } | { letters: string; background: string };

export type MobileApp = {
  id: string;
  /** Short name under the icon. */
  name: string;
  /** Full name, when it is longer than the icon allows. */
  title?: string;
  icon: AppIcon;
  tagline: string;
  summary: string;
  role: Text;
  tech: string[];
  links: Link[];
  preview: PhonePreview;
  /** Tells visitors what they are looking at. */
  previewNote: Text;
};

export type WebApp = {
  id: string;
  name: string;
  summary: string;
  role: Text;
  tech: string[];
  links: Link[];
  preview:
    | { kind: "live"; src: string }
    | { kind: "pages"; address: string; pages: { label: string; src: string; alt: string }[] };
  previewNote: string;
};

export type CaseStudy = {
  id: string;
  name: string;
  context: string;
  /** Dashboard and app screenshots shown next to the title. */
  cover?: { web: string; app: string };
  /** Id of the mobile app to open on the phone. */
  appId?: string;
  problem: Text;
  work: string;
  decisions: { title: string; text: string }[];
  result: Text[];
  tech: string[];
  links: Link[];
};

export type Backend = {
  id: string;
  name: string;
  summary: string;
  decisions: { title: string; text: string }[];
  tech: string[];
  links: Link[];
};

export type Job = {
  company: string;
  role: string;
  place: string;
  /** YYYY-MM. Leave `end` out for the current job. */
  start: string;
  end?: string;
  points: string[];
  tech: string[];
  url?: string;
};
