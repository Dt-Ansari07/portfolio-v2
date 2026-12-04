import { Mail, Phone, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
// import { ContactForm } from "@/components/sections/ContactForm"; // re-enabled in Stage 6
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact" className="border-line bg-surface/40 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading
            eyebrow="06 / Contact"
            title="Let's talk"
            description="Open to MIS, reporting, and junior data analyst roles. The fastest way to reach me is email."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="text-fg hover:text-accent flex items-center gap-3 text-lg transition-colors"
            >
              <Mail className="text-accent h-4 w-4 shrink-0" aria-hidden="true" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phoneDisplay.replace(/\s/g, "")}`}
              className="text-fg hover:text-accent flex items-center gap-3 text-lg transition-colors"
            >
              <Phone className="text-accent h-4 w-4 shrink-0" aria-hidden="true" />
              {profile.phoneDisplay}
            </a>
            <p className="text-fg-muted flex items-center gap-3 text-lg">
              <MapPin className="text-accent h-4 w-4 shrink-0" aria-hidden="true" />
              {profile.location}
            </p>
          </Reveal>

          {/* <Reveal delayMs={80}>
            <ContactForm />
          </Reveal> */}
        </div>
      </div>
    </section>
  );
}
