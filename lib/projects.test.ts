import { describe, expect, it } from "vitest";
import { allProjects, featuredProjects } from "@/lib/projects";

describe("projects", () => {
  it("gives every project at least one link, all over https", () => {
    for (const project of allProjects) {
      const links = Object.values(project.links);
      expect(links.length, project.name).toBeGreaterThan(0);
      for (const link of links) expect(link).toMatch(/^https:\/\//);
    }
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

  it("shows a screenshot with alt text for every featured project", () => {
    for (const project of featuredProjects) {
      expect(project.image?.src, project.name).toMatch(/^\//);
      expect(project.image?.alt.length, project.name).toBeGreaterThan(20);
    }
  });

  it("uses unique slugs", () => {
    const slugs = allProjects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
