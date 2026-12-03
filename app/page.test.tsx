import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { siteConfig } from "@/lib/site";

describe("Home page", () => {
  it("orders the sections hero, projects, experience, then contact", () => {
    const { container } = render(<Home />);

    expect(
      Array.from(container.querySelectorAll("main > section[id]")).map(
        (section) => section.id,
      ),
    ).toEqual(["hero", "projects", "experience", "contact"]);
  });

  it("has no in-page link pointing at an anchor that isn't on the page", () => {
    const { container } = render(<Home />);

    const hashes = [
      ...siteConfig.navLinks.map(({ href }) => href),
      ...Array.from(container.querySelectorAll('a[href^="/#"]')).map(
        (link) => link.getAttribute("href") ?? "",
      ),
    ].map((href) => href.slice(2));
    expect(hashes.length).toBeGreaterThan(0);
    for (const hash of new Set(hashes)) {
      expect(container.querySelector(`#${hash}`), `#${hash}`).not.toBeNull();
    }
  });

  it("has one h1 in the hero, and every other section heading is an h2", () => {
    const { container } = render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const section of container.querySelectorAll(
      "main > section[aria-labelledby]:not(#hero)",
    )) {
      const heading = container.querySelector(
        `#${section.getAttribute("aria-labelledby")}`,
      );
      expect(heading?.tagName).toBe("H2");
    }
  });

  it("numbers the sections after the hero 01, 02, 03 in page order", () => {
    const { container } = render(<Home />);

    const indexes = Array.from(
      container.querySelectorAll("main > section:not(#hero)"),
    ).map((section) => section.querySelector("p > span.text-brand")?.textContent);
    expect(indexes).toEqual(["01", "02", "03"]);
  });

  it("opens every external link in a new tab safely", () => {
    const { container } = render(<Home />);

    const external = container.querySelectorAll('a[href^="http"]');
    expect(external.length).toBeGreaterThan(0);
    for (const link of external) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
