import type { Content } from "@/content";

export function About({ content: { about, ui } }: { content: Content }) {
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="max-w-[40rem] space-y-5 text-xl">
        {about.text.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <div className="grid gap-8">
        <div>
          <h3 className="title text-xl">{ui.education}</h3>
          <ul className="mt-3 space-y-4">
            {about.education.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="text-muted">
                  {item.school}, {item.years}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="title text-xl">{ui.languages}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
            {about.languages.map((item) => (
              <li key={item.name}>
                {item.name} <span className="text-muted">({item.level})</span>
              </li>
            ))}
          </ul>
        </div>
        <details>
          <summary className="title min-h-11 content-center text-xl">{ui.training}</summary>
          <ul className="mt-2 space-y-1 text-muted">
            {about.training.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
