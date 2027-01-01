import { LinkRow } from "@/components/ui/links";
import { Copy } from "@/components/ui/placeholder";
import { caseStudies } from "@/content/site";
import { isTodo } from "@/content/types";

export function CaseStudies() {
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
            <LinkRow links={study.links} className="mt-2" />
          </header>
          <div className="grid max-w-[46rem] gap-9">
            <div>
              <h4 className="title text-xl">Problem</h4>
              <p className="mt-2 text-lg">
                <Copy>{study.problem}</Copy>
              </p>
            </div>
            <div>
              <h4 className="title text-xl">What I did</h4>
              <p className="mt-2 text-lg">{study.work}</p>
            </div>
            <div>
              <h4 className="title text-xl">Technical decisions</h4>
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
              <h4 className="title text-xl">Result</h4>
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
