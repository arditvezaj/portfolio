import { ExternalLink } from "@/components/ui/links";
import type { Content } from "@/content";
import { chartEnd } from "@/content/site";
import { formatMonth, monthIndex } from "@/lib/dates";

/** Each job has a bar on the same scale, so overlapping jobs line up. */
export function Experience({ content: { jobs, ui, locale } }: { content: Content }) {
  const first = Math.min(...jobs.map((job) => monthIndex(job.start)));
  const last = monthIndex(chartEnd);
  const percent = (month: number) => ((month - first) / (last - first)) * 100;

  return (
    <ol className="grid gap-12 md:gap-14">
      {jobs.map((job) => {
        const left = percent(monthIndex(job.start));
        const right = percent(job.end ? monthIndex(job.end) : last);
        return (
          <li
            key={job.company}
            className="grid gap-x-16 gap-y-3 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
          >
            <div>
              <p className="font-semibold">
                <time dateTime={job.start}>{formatMonth(job.start, locale, "short")}</time> {ui.to}{" "}
                {job.end ? (
                  <time dateTime={job.end}>{formatMonth(job.end, locale, "short")}</time>
                ) : (
                  ui.now
                )}
              </p>
              <div aria-hidden="true" className="relative mt-3 h-2 max-w-[20rem] rounded-full bg-line">
                <span
                  className={`absolute inset-y-0 rounded-full ${job.end ? "bg-muted" : "bg-accent"}`}
                  style={{ left: `${left}%`, width: `${right - left}%` }}
                />
              </div>
            </div>
            <div className="max-w-[46rem]">
              <h3 className="title text-2xl">{job.role}</h3>
              <p className="text-lg">
                {job.url ? (
                  <ExternalLink link={{ label: job.company, href: job.url }} className="min-h-0!" />
                ) : (
                  <span className="font-medium">{job.company}</span>
                )}
                , {job.place}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 text-muted">{job.tech.join(", ")}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
