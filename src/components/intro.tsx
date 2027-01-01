import { Copy } from "@/components/ui/placeholder";
import { buttonStyles } from "@/components/ui/links";
import { facts, person } from "@/content/site";

export function Intro() {
  return (
    <>
      <h1 className="display max-w-[15ch] text-[clamp(2.6rem,5.1vw,4.9rem)]">{person.headline}</h1>
      <p className="mt-5 max-w-[34rem] text-lg text-muted md:mt-7 md:text-xl">{person.intro}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#work" className={buttonStyles.primary}>
          View work
        </a>
        <a href={person.cv} download className={buttonStyles.secondary}>
          Download CV
        </a>
      </div>
      <dl className="mt-9 grid max-w-[36rem] grid-cols-[auto_1fr] gap-x-6 gap-y-3 md:gap-x-8">
        {facts.map((fact) => (
          <div key={fact.label} className="contents">
            <dt className="font-semibold">{fact.label}</dt>
            <dd className="text-muted">
              <Copy>{fact.value}</Copy>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
