import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { experience, education } from "@/content/experience";

/** The fact list is derived from existing content, so it cannot drift from the CV. */
export function About() {
  const [current, previous] = experience;
  const inProgress = education.find((e) => e.period === "Pursuing");

  const facts = [
    { label: "Currently", value: `${current.role}, ${current.company}` },
    { label: "Previously", value: `${previous.role}, ${previous.company}` },
    ...(inProgress ? [{ label: "Studying", value: inProgress.credential }] : []),
    { label: "Based in", value: profile.location },
  ];

  return (
    <section id="about" className="border-line border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading eyebrow="01 / About" title="About" />
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal delayMs={80}>
            <p className="text-fg text-xl leading-relaxed sm:text-2xl">{profile.summary}</p>
            <p className="text-fg-muted mt-6 text-base sm:text-lg">{profile.webNote}</p>
          </Reveal>
          <Reveal delayMs={160}>
            <dl className="divide-line border-line divide-y rounded-lg border">
              {facts.map((f) => (
                <div key={f.label} className="p-4">
                  <dt className="text-accent font-mono text-xs tracking-widest uppercase">
                    {f.label}
                  </dt>
                  <dd className="text-fg-strong mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
