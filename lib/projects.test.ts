import { describe, expect, it } from "vitest";
import { allProjects, featuredProjects, otherProjects } from "@/lib/projects";

describe("projects", () => {
  it("serves every link over https", () => {
    for (const project of allProjects) {
      for (const link of Object.values(project.links)) expect(link).toMatch(/^https:\/\//);
    }
  });

  it("gives every smaller project a link to its code", () => {
    for (const project of otherProjects) expect(project.links.code, project.name).toBeDefined();
  });

  it("sends case studies to forwardsoftware.co.nz rather than copying them", () => {
    for (const project of allProjects) {
      if (project.links.caseStudy) {
        expect(project.links.caseStudy).toMatch(
          /^https:\/\/www\.forwardsoftware\.co\.nz\/work\/[a-z0-9-]+$/,
        );
      }
    }
  });

  it("gives every screenshot a local path and real alt text", () => {
    for (const project of featuredProjects) {
      if (!project.image) continue;
      expect(project.image.src, project.name).toMatch(/^\//);
      expect(project.image.alt.length, project.name).toBeGreaterThan(20);
    }
  });

  it("uses unique slugs", () => {
    const slugs = allProjects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
