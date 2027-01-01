"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { Landscape } from "@/components/landscape";
import { useContent } from "@/content/context";
import type { Ui } from "@/content/ui";

/*
 * A walk through PATCH /api/reports/:id of the Emergency Call API. Guards,
 * roles, route and side effects follow src/reports in that repository. The
 * values in the bodies are examples, and nothing is sent.
 */
type Step = { name: string; does: keyof Ui };

const steps: Step[] = [
  { name: "JwtAuthGuard", does: "checkToken" },
  { name: "RolesGuard", does: "checkRole" },
  { name: "ReportsService", does: "checkReport" },
  { name: "Postgres", does: "checkSave" },
];

type Caller = {
  id: string;
  label: keyof Ui;
  /** Index of the step that refuses the request, or null when all pass. */
  stoppedAt: number | null;
  status: string;
  meaning: keyof Ui;
  body: object;
};

const callers: Caller[] = [
  {
    id: "anonymous",
    label: "callerNobody",
    stoppedAt: 0,
    status: "401 Unauthorized",
    meaning: "meaningNobody",
    body: { message: "Unauthorized", statusCode: 401 },
  },
  {
    id: "user",
    label: "callerPerson",
    stoppedAt: 1,
    status: "403 Forbidden",
    meaning: "meaningPerson",
    body: { message: "Forbidden resource", error: "Forbidden", statusCode: 403 },
  },
  {
    id: "center",
    label: "callerCenter",
    stoppedAt: null,
    status: "200 OK",
    meaning: "meaningCenter",
    body: {
      success: true,
      data: {
        id: "a1f0c2d4-…-0001",
        emergencyType: "Fire",
        status: "In Progress",
        note: "A crew is on the way.",
      },
    },
  },
];

export function ApiWalkthrough() {
  const { ui } = useContent();
  const [selected, setSelected] = useState(2);
  const caller = callers[selected];
  const passed = (step: number) => caller.stoppedAt === null || step < caller.stoppedAt;
  const delivered = caller.stoppedAt === null;

  return (
    <div className="relative isolate overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem]">
      <Landscape x={60} width={1500} top={120} />
      <div className="p-2.5 sm:p-6 md:p-10 lg:px-14">
        <div className="rim rounded-[1.25rem] p-[5px] shadow-[0_40px_70px_-28px_rgb(6_22_27/0.6)] md:rounded-[1.6rem] md:p-[7px]">
          <div className="rounded-[0.95rem] bg-panel p-4 md:rounded-[1.2rem] md:p-8">
            <fieldset>
              <legend className="title text-xl">{ui.whoIsCalling}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {callers.map((item, index) => (
                  <label
                    key={item.id}
                    className="flex min-h-11 cursor-pointer items-center rounded-full border-2 border-line px-4 font-medium has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--c-focus)"
                  >
                    <input
                      type="radio"
                      name="caller"
                      value={item.id}
                      checked={index === selected}
                      onChange={() => setSelected(index)}
                      className="sr-only"
                    />
                    {ui[item.label]}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
              <ol aria-label={ui.checksInOrder}>
                {steps.map((step, index) => {
                  const reached = caller.stoppedAt === null || index <= caller.stoppedAt;
                  const ok = passed(index);
                  return (
                    <li key={step.name} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-6">
                      <span
                        aria-hidden="true"
                        className="wire absolute top-10 bottom-0 left-[1.125rem] w-1"
                        data-on={ok}
                      />
                      <span
                        className={`grid size-10 place-items-center rounded-full border-2 ${
                          !reached
                            ? "border-line text-muted"
                            : ok
                              ? "border-accent bg-accent text-on-accent"
                              : "border-ink bg-ink text-ground"
                        }`}
                      >
                        {reached &&
                          (ok ? (
                            <Check aria-hidden="true" className="size-5" strokeWidth={3} />
                          ) : (
                            <X aria-hidden="true" className="size-5" strokeWidth={3} />
                          ))}
                        <span className="sr-only">
                          {!reached ? ui.notReached : ok ? ui.passed : ui.refused}
                        </span>
                      </span>
                      <div className={reached ? "" : "text-muted"}>
                        <p className="font-semibold">{step.name}</p>
                        <p className="text-muted">{ui[step.does]}</p>
                      </div>
                    </li>
                  );
                })}
                <li className="grid grid-cols-2 gap-3">
                  {[
                    { name: ui.dashboards, how: "Server-Sent Events" },
                    { name: ui.reportersPhone, how: ui.pushMessage },
                  ].map((target) => (
                    <div
                      key={target.name}
                      className={`rounded-xl border-2 p-3 ${delivered ? "border-accent" : "border-line text-muted"}`}
                    >
                      <p className="font-semibold">{target.name}</p>
                      <p className="text-[0.95rem] text-muted">
                        {delivered ? target.how : ui.notTold}
                      </p>
                    </div>
                  ))}
                </li>
              </ol>

              <div className="min-w-0">
                <h4 className="font-semibold">{ui.request}</h4>
                <pre className="scroll-thin mt-2 overflow-x-auto rounded-xl bg-ground p-4 font-code text-[0.875rem] leading-relaxed" tabIndex={0}>
                  {`PATCH /api/reports/a1f0c2d4-…-0001\n`}
                  {selected > 0 && "Authorization: Bearer <access_token>\n"}
                  {"\n"}
                  <Json value={{ status: "In Progress", note: "A crew is on the way." }} />
                </pre>
                <div aria-live="polite">
                  <h4 className="mt-6 font-semibold">
                    {ui.response}: {caller.status}
                  </h4>
                  <p className="text-muted">{ui[caller.meaning]}</p>
                  <pre className="scroll-thin mt-2 overflow-x-auto rounded-xl bg-ground p-4 font-code text-[0.875rem] leading-relaxed lg:min-h-[14.5rem]" tabIndex={0}>
                    <Json value={caller.body} />
                  </pre>
                </div>
              </div>
            </div>
            <p className="mt-6 text-[0.95rem] text-muted">
              {ui.apiNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Pretty-printed JSON with colored keys and strings. */
function Json({ value }: { value: object }) {
  const parts = JSON.stringify(value, null, 2).split(/("(?:[^"\\]|\\.)*"(?:\s*:)?)/g);
  return parts.map((part, index) =>
    part.startsWith('"') ? (
      <span key={index} className={part.endsWith(":") ? "text-(--code-key)" : "text-(--code-string)"}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
