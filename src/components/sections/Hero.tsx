import { ArrowRight } from "lucide-react";
import { HeroVisual } from "@/components/canvas/HeroVisual";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { LinkButton } from "@/components/ui/Button";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Backdrop layers, then the 3D visual (poster until the scene is ready). */}
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-30" />
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10">
        <HeroVisual />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-6 py-20">
        {/* The eyebrow and h1 are the LCP candidates, so they are visible from
            first paint; only the supporting content below fades in. */}
        <p className="text-accent mb-6 font-mono text-xs tracking-widest uppercase">
          MIS Executive &middot; Data Analyst &middot; {profile.location}
        </p>
        <h1
          className="text-fg-strong max-w-4xl text-5xl leading-[1.02] font-semibold sm:text-7xl lg:text-8xl"
        >
          {profile.name}
        </h1>
        <p
          className="fade-up text-fg-muted mt-5 text-lg sm:text-2xl"
          style={{ animationDelay: "140ms" }}
        >
          {profile.title}
        </p>
        <p
          className="fade-up text-fg mt-6 max-w-2xl text-base sm:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {profile.tagline}
        </p>
        <p
          className="fade-up text-fg-muted mt-4 max-w-2xl text-sm sm:text-base"
          style={{ animationDelay: "230ms" }}
        >
          {profile.taglineSecondary}
        </p>

        <div
          className="fade-up mt-9 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "260ms" }}
        >
          <LinkButton href="#projects" variant="primary">
            View projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton href="#contact" variant="secondary">
            Get in touch
          </LinkButton>
        </div>

        <div className="fade-up mt-16" style={{ animationDelay: "320ms" }}>
          <KpiStrip />
        </div>
      </div>
    </section>
  );
}
