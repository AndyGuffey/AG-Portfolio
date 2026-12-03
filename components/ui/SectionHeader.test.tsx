import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeader } from "@/components/ui/SectionHeader";

const props = {
  index: "01",
  eyebrow: "Eyebrow",
  title: "Title",
  description: "Description",
};

describe("SectionHeader", () => {
  it("puts the description in the last five columns by default", () => {
    render(<SectionHeader {...props} />);

    expect(screen.getByText("Description")).toHaveClass("md:col-span-5");
  });

  it("lines the description up with a body that has a four-column aside", () => {
    const { container } = render(<SectionHeader {...props} layout="aside" />);

    expect(container.firstChild).toHaveClass("md:gap-12");
    expect(screen.getByText("Description")).toHaveClass(
      "md:col-span-7",
      "md:col-start-6",
    );
  });
});
