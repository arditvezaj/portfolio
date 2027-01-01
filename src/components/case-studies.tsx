import Image from "next/image";
import { Landscape } from "@/components/landscape";
import { OpenOnPhone } from "@/components/phone/open-on-phone";
import { LinkRow } from "@/components/ui/links";
import { Copy } from "@/components/ui/placeholder";
import type { Content } from "@/content";
import { isTodo } from "@/content/types";

/** The dashboard and the app side by side, in front of the same landscape. */
function Cover({ web, app }: { web: string; app: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative isolate mt-6 aspect-[16/11] max-w-[30rem] overflow-hidden rounded-3xl"
    >
      <Landscape x={400} width={1400} />
      <div className="rim absolute top-[13%] left-[6%] w-[74%] rounded-lg p-[3px]">
        <Image src={web} alt="" width={640} height={400} sizes="320px" className="w-full rounded-md" />
      </div>
      <div className="rim absolute right-[7%] -bottom-[12%] w-[27%] rounded-[1.1rem] p-[2px] shadow-[0_12px_30px_-8px_rgb(6_22_27/0.7)]">
        <div className="rounded-[1rem] bg-[#050809] p-[2px]">
          <Image src={app} alt="" width={393} height={852} sizes="130px" className="w-full rounded-[0.9rem]" />
        </div>
      </div>
    </div>
  );
}

export function CaseStudies({ content: { caseStudies, ui } }: { content: Content }) {
  return (
    <div className="grid gap-16 md:gap-24">
      {caseStudies.map((study) => (
        <article
          key={study.id}
          aria-labelledby={`case-${study.id}`}
          className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
        >
          <header className="lg:sticky lg:top-28 lg:self-start">
            <h3 id={`case-${study.id}`} className="title text-3xl md:text-4xl">
              {study.name}
            </h3>
            <p className="mt-2 text-muted">{study.context}</p>
            <p className="mt-5 max-w-[30rem]">{study.tech.join(", ")}</p>
            {study.cover && <Cover {...study.cover} />}
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              {study.appId && <OpenOnPhone appId={study.appId} name={study.name} />}
              <LinkRow links={study.links} />
            </div>
            {study.note && <p className="text-muted">{study.note}</p>}
          </header>
          <div className="grid max-w-[46rem] gap-9">
            <div>
              <h4 className="title text-xl">{ui.problem}</h4>
              <p className="mt-2 text-lg">
                <Copy>{study.problem}</Copy>
              </p>
            </div>
            <div>
              <h4 className="title text-xl">{ui.whatIDid}</h4>
              <p className="mt-2 text-lg">{study.work}</p>
            </div>
            <div>
              <h4 className="title text-xl">{ui.decisions}</h4>
              <dl className="mt-3 grid gap-5 border-l-4 border-accent pl-5">
                {study.decisions.map((decision) => (
                  <div key={decision.title}>
                    <dt className="font-semibold">{decision.title}</dt>
                    <dd className="text-muted">{decision.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h4 className="title text-xl">{ui.result}</h4>
              {study.result.map((item) => (
                <p key={isTodo(item) ? item.todo : item} className="mt-2 text-lg">
                  <Copy>{item}</Copy>
                </p>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
