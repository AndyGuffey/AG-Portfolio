import { ArrowUpRightIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/lib/site";

const channels = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "GitHub", value: "AndyGuffey", href: siteConfig.gitHubUrl },
  { label: "LinkedIn", value: "andy--guffey", href: siteConfig.linkedInUrl },
  {
    label: "Project work",
    value: "forwardsoftware.co.nz",
    href: siteConfig.business.url,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-32">
        <SectionHeader
          index="03"
          eyebrow="Contact"
          headingId="contact-heading"
          title="Get in touch"
          description="If you have software that needs building, start with Forward Software. For anything else, email me or find me on GitHub and LinkedIn."
          className="mb-16 md:mb-24"
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => {
            const external = channel.href.startsWith("http");
            return (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex h-full flex-col justify-between gap-8 rounded-[2rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface-raised"
                >
                  <span className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                    {channel.label}
                    {external ? (
                      <ArrowUpRightIcon
                        className="h-4 w-4 text-brand transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    ) : (
                      <EnvelopeSimpleIcon className="h-4 w-4 text-brand" aria-hidden />
                    )}
                  </span>
                  <span className="break-all text-base font-medium text-text">
                    {channel.value}
                    {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
