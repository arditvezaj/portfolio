import { ArrowUpRight } from "lucide-react";
import type { Link } from "@/content/types";

const isExternal = (href: string) => /^https?:/.test(href);

export function ExternalLink({ link, className = "" }: { link: Link; className?: string }) {
  return (
    <a
      href={link.href}
      className={`text-link inline-flex min-h-11 items-center gap-1 font-medium ${className}`}
      {...(isExternal(link.href) ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {link.label}
      {isExternal(link.href) && (
        <>
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  );
}

export function LinkRow({ links, className = "" }: { links: Link[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 ${className}`}>
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink link={link} />
        </li>
      ))}
    </ul>
  );
}

export const buttonStyles = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-on-accent transition-[filter] hover:brightness-[1.07] active:brightness-95",
  secondary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 font-semibold text-ink transition-colors hover:bg-ink hover:text-ground",
};
