import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { developmentRoles, operationsRoles, qualifications, type Role } from "@/lib/experience";
import { siteConfig } from "@/lib/site";

function RoleList({ roles, headingId }: { roles: readonly Role[]; headingId: string }) {
  return (
    <ol aria-labelledby={headingId} className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
      {roles.map((role) => (
        <li key={role.company} className="border-t border-line-strong pt-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
            {role.company}
          </p>
          <p className="mt-2 text-lg font-semibold tracking-tight text-text">{role.title}</p>
          {role.dates ? (
            <p className="mt-1 font-mono text-xs text-subtle">{role.dates}</p>
          ) : null}
          <p className="mt-2 text-sm leading-relaxed text-muted">{role.summary}</p>
        </li>
      ))}
    </ol>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-32">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          headingId="experience-heading"
          title="From operations to AI product engineering"
          description="Years inside the systems businesses run on, then development placements and client builds. I now take on freelance and contract work as Forward Software."
          layout="aside"
          className="mb-16 md:mb-24"
        />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3
              id="qualifications-heading"
              className="font-mono text-xs uppercase tracking-[0.2em] text-subtle"
            >
              Qualifications
            </h3>
            <ol
              aria-labelledby="qualifications-heading"
              className="mt-4 divide-y divide-line border-y border-line"
            >
              {qualifications.map((qualification) => (
                <li key={qualification.title} className="flex flex-col gap-1 py-3">
                  <span className="text-sm text-text">{qualification.title}</span>
                  {qualification.note ? (
                    <span className="text-xs text-muted">{qualification.note}</span>
                  ) : null}
                  <span className="font-mono text-xs text-subtle">
                    <span className="text-brand">{qualification.institution}</span>
                    {" · "}
                    {qualification.year}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="rounded-[2rem] border border-line bg-surface p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
                Now · Freelance &amp; contract
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-text">
                {siteConfig.business.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The name I freelance under: internal tools, automation and MVPs
                for NZ businesses and founders.
              </p>
              <ExternalLink
                href={siteConfig.business.url}
                className="mt-4 text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-text"
              >
                forwardsoftware.co.nz
              </ExternalLink>
            </div>

            <h3
              id="development-heading"
              className="mt-16 text-xl font-semibold tracking-tight text-text"
            >
              Development
            </h3>
            <RoleList roles={developmentRoles} headingId="development-heading" />

            <h3
              id="before-code-heading"
              className="mt-16 text-xl font-semibold tracking-tight text-text"
            >
              Before I wrote code
            </h3>
            <RoleList roles={operationsRoles} headingId="before-code-heading" />
            <ExternalLink
              href={siteConfig.linkedInUrl}
              className="mt-8 text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-text"
            >
              Full work history on LinkedIn
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
