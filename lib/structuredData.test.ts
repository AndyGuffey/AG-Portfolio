import { describe, expect, it } from "vitest";
import { profilePageJsonLd, serializeJsonLd } from "@/lib/structuredData";
import { siteConfig } from "@/lib/site";

describe("profilePageJsonLd", () => {
  const data = profilePageJsonLd();
  const person = data.mainEntity as Record<string, unknown>;

  it("describes Andy as the page's main entity", () => {
    expect(data["@type"]).toBe("ProfilePage");
    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe(siteConfig.name);
  });

  it("links the profiles that identify him, all over https", () => {
    expect(person.sameAs).toEqual([siteConfig.gitHubUrl, siteConfig.linkedInUrl]);
    for (const url of person.sameAs as string[]) expect(url).toMatch(/^https:\/\//);
  });

  it("points to the Forward Software Organization by its @id", () => {
    expect((person.worksFor as Record<string, unknown>)["@id"]).toBe(
      "https://www.forwardsoftware.co.nz/#organization",
    );
  });

  it("uses absolute URLs for the page and photo", () => {
    expect(person.url).toBe(siteConfig.url);
    expect(person.image).toMatch(new RegExp(`^${siteConfig.url}/`));
  });

  it("lists each institution once", () => {
    const names = (person.alumniOf as { name: string }[]).map((o) => o.name);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toContain("Mission Ready");
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so a string can't close the script tag", () => {
    const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ text: "</script><script>alert(1)</script>" });
  });
});
