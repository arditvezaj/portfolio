export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-16 md:py-28">
      <h2 id={`${id}-title`} className="display max-w-[18ch] text-[clamp(2.1rem,4vw,3.6rem)]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[38rem] text-lg text-muted">{lead}</p>}
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  );
}
