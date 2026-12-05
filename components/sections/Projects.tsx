import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ProjectVideo } from "@/components/ui/ProjectVideo";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { featuredProjects, otherProjects, type Project } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

/** Display order: the running thing first, then the write-up, then the code. */
const linkLabels = {
  live: "Visit the live site",
  caseStudy: "Read the case study",
  code: "Code",
} as const;

function ProjectLinks({ project }: { project: Project }) {
  if (Object.keys(project.links).length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {(Object.keys(linkLabels) as (keyof typeof linkLabels)[]).map((key) => {
        const href = project.links[key];
        return href ? (
          <li key={key}>
            <ExternalLink
              href={href}
              className="font-medium text-brand hover:text-brand-strong"
            >
              {linkLabels[key]}
              <span className="sr-only">: {project.name}</span>
            </ExternalLink>
          </li>
        ) : null;
      })}
    </ul>
  );
}

function TechList({ tech }: { tech: readonly string[] }) {
  return (
    <ul aria-label="Tech" className="flex flex-wrap gap-2">
      {tech.map((name) => (
        <li
          key={name}
          className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-32">
        <SectionHeader
          index="01"
          eyebrow="Projects"
          headingId="projects-heading"
          title="Things I've built"
          description="Client work first, with case studies on the Forward Software site, then a smaller project from my GitHub."
          className="mb-16 md:mb-24"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => {
            // A project without a screenshot spans the row; with a video, it
            // sits beside the words. Otherwise the media goes on top.
            const wide = !project.image;
            return (
              <FadeInOnScroll
                key={project.slug}
                delayMs={index * 80}
                className={wide ? "lg:col-span-2" : undefined}
              >
                <article
                  aria-labelledby={`${project.slug}-title`}
                  className={`flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-line bg-surface shadow-[0_20px_40px_-15px_rgba(5,7,12,0.6)] ${wide && project.video ? "lg:grid lg:grid-cols-[1.2fr_1fr]" : ""}`}
                >
                  {project.video && wide ? (
                    <div className="relative aspect-video border-b border-line lg:aspect-auto lg:min-h-full lg:border-r lg:border-b-0">
                      <ProjectVideo video={project.video} name={project.name} />
                    </div>
                  ) : project.video ? (
                    <div className="relative aspect-video border-b border-line">
                      <ProjectVideo video={project.video} name={project.name} />
                    </div>
                  ) : project.image ? (
                    <div className="relative aspect-[16/10] border-b border-line">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col gap-6 p-8 md:p-10">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
                        {project.label}
                      </p>
                      <h3
                        id={`${project.slug}-title`}
                        className="mt-3 text-2xl font-semibold tracking-tight text-text"
                      >
                        {project.name}
                      </h3>
                      <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
                        {project.summary}
                      </p>
                    </div>
                    <TechList tech={project.tech} />
                    <div className="mt-auto">
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </article>
              </FadeInOnScroll>
            );
          })}
        </div>

        <h3
          id="more-projects-heading"
          className="mt-20 font-mono text-xs uppercase tracking-[0.2em] text-subtle"
        >
          Also on GitHub
        </h3>
        <ul
          aria-labelledby="more-projects-heading"
          className="mt-6 divide-y divide-line border-y border-line"
        >
          {otherProjects.map((project) => (
            <li
              key={project.slug}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
                  {project.label}
                </p>
                <h4 className="mt-2 text-lg font-semibold tracking-tight text-text">
                  {project.name}
                </h4>
              </div>
              <p className="text-base leading-relaxed text-muted md:col-span-5">
                {project.summary}
              </p>
              <div className="flex flex-col gap-4 md:col-span-3 md:items-end">
                <TechList tech={project.tech} />
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ul>

        <ExternalLink
          href={siteConfig.gitHubUrl}
          className="mt-8 text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-text"
        >
          Everything else on GitHub
        </ExternalLink>
      </div>
    </section>
  );
}
