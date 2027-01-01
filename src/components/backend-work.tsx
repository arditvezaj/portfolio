import { ApiWalkthrough } from "@/components/api/api-walkthrough";
import { LinkRow } from "@/components/ui/links";
import type { Content } from "@/content";
import type { Backend } from "@/content/types";

function Decisions({ items, className }: { items: Backend["decisions"]; className?: string }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-semibold">{item.title}</dt>
          <dd className="mt-1 text-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BackendWork({ content: { backends } }: { content: Content }) {
  const [main, ...others] = backends;
  return (
    <>
      <div className="mb-8 max-w-[42rem]">
        <h3 className="title text-2xl md:text-3xl">{main.name}</h3>
        <p className="mt-2 text-lg">{main.summary}</p>
      </div>
      <ApiWalkthrough />
      <Decisions items={main.decisions} className="mt-10 grid gap-8 md:grid-cols-3" />
      <p className="mt-8 text-muted">{main.tech.join(", ")}</p>
      <LinkRow links={main.links} />

      <div className="mt-14 grid gap-14 border-t-2 border-line pt-12 md:grid-cols-2 md:gap-16">
        {others.map((item) => (
          <article key={item.id}>
            <h3 className="title text-2xl">{item.name}</h3>
            <p className="mt-2">{item.summary}</p>
            <Decisions items={item.decisions} className="mt-5 grid gap-4" />
            <p className="mt-5 text-muted">{item.tech.join(", ")}</p>
            <LinkRow links={item.links} />
          </article>
        ))}
      </div>
    </>
  );
}
