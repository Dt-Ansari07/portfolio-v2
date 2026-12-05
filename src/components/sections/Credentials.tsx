import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { education, certifications } from "@/content/experience";

export function Credentials() {
  return (
    <section id="credentials" className="border-line border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading eyebrow="05 / Credentials" title="Education & Certifications" />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <Reveal>
            <h3 className="text-fg-muted mb-5 font-mono text-xs tracking-widest uppercase">
              Education
            </h3>
            <ul className="space-y-6">
              {education.map((entry) => (
                <li key={entry.institution} className="border-line border-t pt-5">
                  <p className="text-accent font-mono text-xs">{entry.period}</p>
                  <p className="text-fg-strong mt-1 text-lg font-semibold">
                    {entry.credential}
                  </p>
                  <p className="text-fg-muted text-sm">
                    {entry.institution} &middot; {entry.location}
                  </p>
                  {entry.detail ? (
                    <p className="text-fg mt-2 text-sm">{entry.detail}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={80}>
            <h3 className="text-fg-muted mb-5 font-mono text-xs tracking-widest uppercase">
              Certifications
            </h3>
            <ul className="space-y-6">
              {certifications.map((cert) => (
                <li key={cert.name} className="border-line border-t pt-5">
                  <p className="text-accent font-mono text-xs">{cert.period}</p>
                  <p className="text-fg-strong mt-1 text-lg font-semibold">{cert.name}</p>
                  <p className="text-fg-muted text-sm">{cert.issuer}</p>
                  <p className="text-fg mt-2 text-sm">{cert.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
