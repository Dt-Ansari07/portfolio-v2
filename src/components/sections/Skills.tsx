import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="border-line border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading eyebrow="04 / Skills" title="Skills" />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.group} delayMs={i * 60}>
              <div className="border-line bg-surface hover:border-accent/60 h-full rounded-lg border p-6 transition-colors hover:shadow-[0_0_30px_-12px_var(--accent-glow)]">
                <h3 className="text-fg-strong mb-5 text-lg font-semibold">{group.group}</h3>
                <ul className="text-fg-muted space-y-2.5 text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="bg-accent h-1 w-1 shrink-0 rounded-full"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
