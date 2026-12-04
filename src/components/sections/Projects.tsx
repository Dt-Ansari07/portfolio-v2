import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";

/**
 * Per-project source links are intentionally not rendered: every `repoUrl` in
 * src/content/projects.ts is still the GitHub profile placeholder. Render a
 * "View source" link here once each project has its real repository URL.
 */
export function Projects() {
  return (
    <section id="projects" className="border-line bg-surface/40 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Projects"
            title="Projects"
            description="Independent data projects from my resume."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delayMs={i * 80}>
              <article className="border-line bg-surface hover:border-accent/60 group relative flex h-full flex-col overflow-hidden rounded-lg border p-7 transition-colors hover:shadow-[0_0_40px_-14px_var(--accent-glow)]">
                <span
                  aria-hidden="true"
                  className="text-line group-hover:text-accent/30 absolute top-3 right-5 font-mono text-6xl font-semibold transition-colors"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-accent max-w-[75%] font-mono text-xs">{project.category}</p>
                <h3 className="text-fg-strong mt-3 max-w-[85%] text-2xl font-semibold">
                  {project.title}
                </h3>
                <p className="text-fg-muted mt-3">{project.summary}</p>

                <ul className="text-fg marker:text-accent mt-5 list-disc space-y-2 pl-5 text-sm">
                  {project.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
