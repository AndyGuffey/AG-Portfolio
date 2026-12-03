import { ExternalLink } from "@/components/ui/ExternalLink";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-8 font-mono text-xs text-subtle md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.location}.
        </p>
        <ExternalLink href={siteConfig.business.url} className="hover:text-text">
          Project work: {siteConfig.business.name}
        </ExternalLink>
      </div>
    </footer>
  );
}
