import { LinkRow } from "@/components/ui/links";
import { Copy } from "@/components/ui/placeholder";
import type { MobileApp } from "@/content/types";

/** What the app is, next to the phone (or behind "About" on small screens). */
export function ProjectDetails({ app }: { app: MobileApp }) {
  return (
    <div className="max-w-[36rem]">
      <p className="title text-xl">{app.tagline}</p>
      <p className="mt-4">{app.summary}</p>
      <dl className="mt-6 grid gap-4">
        <div>
          <dt className="text-sm font-semibold text-muted">My role</dt>
          <dd>
            <Copy>{app.role}</Copy>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-muted">Built with</dt>
          <dd>{app.tech.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-muted">On the phone</dt>
          <dd>
            <Copy>{app.previewNote}</Copy>
          </dd>
        </div>
      </dl>
      <LinkRow links={app.links} className="mt-4" />
    </div>
  );
}
