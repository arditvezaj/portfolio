import type { Locale } from "@/i18n/locales";

/** The same text in every language. */
export type Translations = Record<Locale, string>;

/** How content is written: any text or number may be given once, or once per language. */
export type Source<T> = T extends string
  ? string extends T
    ? T | Translations
    : T
  : T extends number
    ? T | Record<Locale, number>
    : T extends (infer Item)[]
    ? Source<Item>[]
    : T extends object
      ? { [Key in keyof T]: Source<T[Key]> }
      : T;

/** Something the owner still has to provide. Rendered as a marked placeholder. */
export type Todo = { todo: string };
export type Text = string | Todo;

export const todo = (what: string | Translations): Source<Todo> => ({ todo: what });
export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export type Link = { label: string; href: string };

/** A part of a screenshot that opens another screen. Places are in points, on a picture 393 points wide. */
export type Hotspot = {
  label: string;
  /** Id of the screen, or "back" for the one before. */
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
  /** The whole screen, including what you only see after scrolling. */
  src: string;
  /** Height of the picture in points. */
  height: number;
  /** Parts of the picture that stay in place while the rest scrolls, such as the title and the tab bar. */
  top?: number;
  bottom?: number;
  /** A black screen, such as an opened photo. The clock turns white. */
  dark?: boolean;
  hotspots: Hotspot[];
};

/**
 * What runs inside the phone, best option first:
 * live web build, real screenshots, recording, or a written summary.
 */
export type PhonePreview =
  | {
      kind: "live";
      src: string;
      background: string;
      clearHomeBar?: boolean;
      /** The app sets its theme-color and page background per screen, and the phone follows. */
      followsColors?: boolean;
    }
  | { kind: "screens"; start: string; background: string; screens: AppScreen[] }
  | { kind: "recording"; src: string; poster?: string; background: string }
  | {
      kind: "summary";
      missing: Todo;
      topics: { title: string; text: string; tech: string[] }[];
    };

/** Icons are PNG files, because the link preview image can only draw those. Letters stand in for a missing one. */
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
  icon: string;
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
  /** Shown instead of a code link when the repository is private. */
  note?: string;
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
  /** Also used there, but only counted in the phone's Stack app. */
  moreTech?: string[];
  url?: string;
};

export type Person = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  /** As it should be shown, with the country code. The link leaves the spaces out. */
  phone: string;
  cv: string;
  github: Link;
  linkedin: Link;
  timeZone: string;
};

export type About = {
  text: string[];
  education: { title: string; school: string; years: string }[];
  languages: { name: string; level: string }[];
  training: string[];
};

export type Site = {
  person: Person;
  seo: { title: string; description: string };
  facts: { label: string; value: Text }[];
  sections: Record<"work" | "web" | "backend" | "experience" | "skills" | "about", { title: string; lead?: string }>;
  nav: Link[];
  mobileApps: MobileApp[];
  webApps: WebApp[];
  caseStudies: CaseStudy[];
  backends: Backend[];
  jobs: Job[];
  skills: { area: string; items: string[] }[];
  about: About;
};
