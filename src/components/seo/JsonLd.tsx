import { profile } from "@/content/profile";
import { siteConfig } from "@/lib/site-config";

/** Fixes audit Section 8 (SEO): no structured data existed on the old site. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: siteConfig.description,
    url: siteConfig.url,
    worksFor: { "@type": "Organization", name: "GoMechanic" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Delhi" },
    knowsAbout: [
      "MIS reporting",
      "Operational reporting",
      "Advanced Excel",
      "Python automation",
      "Data analysis",
      "Business intelligence",
      "Tableau",
      "Laravel",
    ],
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    sameAs: [profile.links.linkedin, profile.links.github],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
