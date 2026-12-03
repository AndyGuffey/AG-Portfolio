import { ArrowUpRightIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CopyButton } from "@/components/ui/CopyButton";
import { siteConfig } from "@/lib/site";

const openTo = ["Full-time developer roles", "Contract roles", "Freelance projects"] as const;

const links = [
  { label: "GitHub", value: "AndyGuffey", href: siteConfig.gitHubUrl },
  { label: "LinkedIn", value: "andy--guffey", href: siteConfig.linkedInUrl },
  {
    label: "Freelance projects",
    value: "forwardsoftware.co.nz",
    href: siteConfig.business.url,
  },
] as const;

const [emailUser, emailDomain] = siteConfig.email.split("@");

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-32">
        <SectionHeader
          index="03"
          eyebrow="Contact"
          headingId="contact-heading"
          title="Get in touch"
          description="Hiring, or have something that needs building? Email is the quickest way to reach me."
          className="mb-16 md:mb-24"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col justify-between gap-10 rounded-[2rem] border border-line bg-surface p-8 lg:col-span-2 md:p-10">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                <EnvelopeSimpleIcon className="h-4 w-4 text-brand" aria-hidden />
                Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 block text-xl font-semibold tracking-tight text-text underline decoration-line-strong underline-offset-8 transition-colors [overflow-wrap:anywhere] hover:decoration-brand sm:text-2xl md:text-4xl"
              >
                {emailUser}@<wbr />
                {emailDomain}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brand-strong active:scale-[0.98]"
              >
                Send an email
              </a>
              <CopyButton
                value={siteConfig.email}
                label="email address"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-text transition-colors hover:bg-white/5"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-line bg-surface p-8 md:p-10">
            <h3
              id="open-to-heading"
              className="font-mono text-xs uppercase tracking-[0.2em] text-subtle"
            >
              Open to
            </h3>
            <ul aria-labelledby="open-to-heading" className="mt-4 divide-y divide-line">
              {openTo.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 text-base text-text">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Based in {siteConfig.location}.
            </p>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-8 rounded-[2rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface-raised"
              >
                <span className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                  {link.label}
                  <ArrowUpRightIcon
                    className="h-4 w-4 text-brand transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
                <span className="break-all text-base font-medium text-text">
                  {link.value}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
