import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" className="border-line bg-surface/40 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Experience"
            title="Experience"
            description="What I've been doing on the job, in order."
          />
        </Reveal>

        <ol className="border-line relative ml-2 space-y-14 border-l pl-8 sm:pl-12">
          {experience.map((entry, i) => (
            <li key={entry.company} className="relative">
              <span
                aria-hidden="true"
                className="bg-accent absolute top-2 -left-[2.4rem] h-2.5 w-2.5 rounded-full shadow-[0_0_12px_var(--accent-glow)] sm:-left-[3.4rem]"
              />
              <Reveal delayMs={i * 80}>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
                  <div>
                    <p className="text-accent font-mono text-xs">{entry.period}</p>
                    <h3 className="text-fg-strong mt-2 text-2xl font-semibold">
                      {entry.company}
                    </h3>
                    <p className="text-fg mt-1">{entry.role}</p>
                    <p className="text-fg-muted text-sm">{entry.location}</p>
                  </div>
                  <ul className="text-fg marker:text-accent list-disc space-y-3 pl-5">
                    {entry.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
