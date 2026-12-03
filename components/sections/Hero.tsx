import Image from "next/image";
import { ArrowDownIcon, GithubLogoIcon, MapPinIcon } from "@phosphor-icons/react/ssr";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { siteConfig } from "@/lib/site";

const snapshot = [
  { term: "Studying", detail: "Postgraduate Diploma in AI Product Engineering" },
  { term: "Stack", detail: "Next.js · TypeScript · React · Node.js · Supabase/PostgreSQL" },
  { term: "Location", detail: siteConfig.location },
];

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden border-b border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] -top-[30%] h-[70vh] w-[70vh] rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-16 px-4 pb-16 pt-32 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-36">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
            <MapPinIcon className="h-3.5 w-3.5 text-brand" aria-hidden />
            {siteConfig.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-balance text-4xl font-semibold leading-[1.02] tracking-tighter text-text sm:text-5xl md:text-6xl"
          >
            {siteConfig.name}
            <span className="block text-brand">{siteConfig.tagline}.</span>
          </h1>

          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">
            I build web apps and AI tools with Next.js, TypeScript, React and
            Supabase. I&rsquo;ve done development placements at Datacom and
            Riverhorse Technologies, and before that I spent years in operations,
            so I start with how the work actually runs.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticLink
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brand-strong active:scale-[0.98]"
            >
              See my projects
              <ArrowDownIcon
                weight="bold"
                className="h-4 w-4 transition-transform duration-300 ease-fluid group-hover:translate-y-0.5"
                aria-hidden
              />
            </MagneticLink>
            <ExternalLink
              href={siteConfig.gitHubUrl}
              className="gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium text-text hover:bg-white/5"
            >
              <GithubLogoIcon className="h-4 w-4" aria-hidden />
              GitHub
            </ExternalLink>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-[0_20px_40px_-15px_rgba(5,7,12,0.6)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] lg:aspect-[4/5]">
              <Image
                src="/about/andy-guffey.jpg"
                alt="Black-and-white portrait of Andy Guffey, smiling, in a flannel shirt"
                fill
                priority
                className="object-cover object-[center_20%] lg:object-top"
                sizes="(max-width: 1024px) 448px, 33vw"
              />
            </div>
            <dl className="divide-y divide-line px-4 py-2">
              {snapshot.map((item) => (
                <div key={item.term} className="flex flex-col gap-1 py-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                    {item.term}
                  </dt>
                  <dd className="text-sm text-text">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
