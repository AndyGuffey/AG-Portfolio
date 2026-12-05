import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ProjectVideo } from "@/components/ui/ProjectVideo";
import type { ProjectVideo as ProjectVideoData } from "@/lib/projects";

const video: ProjectVideoData = {
  id: "demo",
  preview: "/work/preview.mp4",
  previewPoster: "/work/preview.webp",
  full: "/work/full.mp4",
  poster: "/work/poster.webp",
  duration: "1:42",
  description: "A walkthrough of the app on a phone.",
};

const reducedMotion = (reduce: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce,
    media: query,
  }));

beforeEach(() => {
  // jsdom implements neither media playback nor modal dialogs.
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  HTMLDialogElement.prototype.showModal = vi.fn();
  vi.stubGlobal("IntersectionObserver", undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ProjectVideo", () => {
  it("plays the silent preview in the card", () => {
    reducedMotion(false);
    const { container } = render(
      <ProjectVideo video={video} name="Lightly Used" />,
    );
    const preview = container.querySelector("video")!;
    expect(preview.muted).toBe(true);
    expect(preview).toHaveAttribute("poster", "/work/preview.webp");
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("shows only the poster to people who ask for reduced motion", () => {
    reducedMotion(true);
    render(<ProjectVideo video={video} name="Lightly Used" />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("opens the full video, described for screen readers", () => {
    reducedMotion(true);
    render(<ProjectVideo video={video} name="Lightly Used" />);
    const button = screen.getByRole("button", { name: /watch the demo/i });
    expect(button).toHaveAccessibleDescription(
      "A walkthrough of the app on a phone.",
    );

    fireEvent.click(button);

    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(
      document.querySelector('source[src="/work/full.mp4"]'),
    ).not.toBeNull();
  });
});
