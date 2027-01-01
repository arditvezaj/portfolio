import type { Content } from "@/content";

export function Skills({ content: { skills } }: { content: Content }) {
  return (
    <dl className="grid gap-x-16 gap-y-8 md:grid-cols-2">
      {skills.map((group) => (
        <div key={group.area}>
          <dt className="title text-xl">{group.area}</dt>
          <dd className="mt-1 max-w-[34rem] text-lg text-muted">{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
