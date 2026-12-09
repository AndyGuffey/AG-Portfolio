import { qualifications } from "@/lib/experience";
import { siteConfig } from "@/lib/site";

type JsonLdValue = string | number | boolean | JsonLdNode | readonly JsonLdValue[];
type JsonLdNode = { readonly [key: string]: JsonLdValue };

const personId = `${siteConfig.url}/#person`;

/**
 * Schema.org ProfilePage about Andy, for search engines and AI assistants.
 * Built from the same data as the visible page so the two can't drift apart.
 */
export function profilePageJsonLd(): JsonLdNode {
  const institutions = [...new Set(qualifications.map((q) => q.institution))];

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteConfig.url,
    mainEntity: {
      "@type": "Person",
      "@id": personId,
      name: siteConfig.name,
      url: siteConfig.url,
      image: `${siteConfig.url}/about/andy-guffey.jpg`,
      jobTitle: siteConfig.tagline,
      description:
        "Full-stack & AI developer in Auckland building web apps and AI tools with Next.js, TypeScript, React and Supabase, and completing a Postgraduate Diploma in AI Product Engineering.",
      email: `mailto:${siteConfig.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Auckland",
        addressCountry: "NZ",
      },
      worksFor: {
        "@type": "Organization",
        // Same @id as the Organization on forwardsoftware.co.nz, so both sites describe one business.
        "@id": `${siteConfig.business.url}/#organization`,
        name: siteConfig.business.name,
        url: siteConfig.business.url,
      },
      alumniOf: institutions.map((name) => ({ "@type": "EducationalOrganization", name })),
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "React",
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "AI product engineering",
        "LLM evaluation",
      ],
      sameAs: [siteConfig.gitHubUrl, siteConfig.linkedInUrl],
    },
  };
}

/** JSON for a `<script type="application/ld+json">`, with `<` escaped so no string can close the tag. */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
