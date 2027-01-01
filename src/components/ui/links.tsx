"use client";

import { ArrowUpRight } from "lucide-react";
import { useContent } from "@/content/context";
import type { Link } from "@/content/types";

const isExternal = (href: string) => /^https?:/.test(href);

export function ExternalLink({ link, className = "" }: { link: Link; className?: string }) {
  const { ui } = useContent();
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
          <span className="sr-only">{ui.newTab}</span>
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
