"use client";

import { useEffect, useRef } from "react";
import { PlayIcon, XIcon } from "@phosphor-icons/react";
import type { ProjectVideo as ProjectVideoData } from "@/lib/projects";

type ProjectVideoProps = {
  video: ProjectVideoData;
  /** The project's name, for the button and dialog labels. */
  name: string;
};

/**
 * A silent preview that loops in the card, and the full demo, with sound, in a
 * dialog. The preview only plays while it's on screen, and not at all for
 * people who ask for reduced motion: they see the poster instead.
 */
export function ProjectVideo({ video, name }: ProjectVideoProps) {
  const preview = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const descriptionId = `${video.id}-description`;

  useEffect(() => {
    const el = preview.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return;
    // Autoplay can be refused (Low Power Mode, data saver); the poster stays.
    const play = () => el.play()?.catch(() => {});
    if (typeof IntersectionObserver === "undefined") {
      play();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function open() {
    preview.current?.pause();
    dialog.current?.showModal();
    full.current?.play()?.catch(() => {});
  }

  function onClose() {
    full.current?.pause();
  }

  return (
    <>
      <div className="relative h-full w-full bg-ink">
        <video
          ref={preview}
          className="h-full w-full object-cover"
          poster={video.previewPoster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
        >
          <source src={video.preview} type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={open}
          aria-describedby={descriptionId}
          className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs sm:bottom-5 sm:left-5 sm:px-5 sm:py-3 sm:text-sm font-medium text-text ring-1 ring-line-strong backdrop-blur transition-colors hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <PlayIcon className="h-4 w-4" weight="fill" aria-hidden />
          Watch the demo
          <span className="hidden text-muted sm:inline">
            · {video.duration}, with sound
          </span>
          <span className="sr-only">: {name}</span>
        </button>
        <p id={descriptionId} className="sr-only">
          {video.description}
        </p>
      </div>

      <dialog
        ref={dialog}
        onClose={onClose}
        aria-label={`${name} demo video`}
        className="m-auto w-[min(92vw,1280px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/90"
      >
        <form method="dialog" className="mb-3 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted ring-1 ring-line-strong hover:text-text focus-visible:outline-2 focus-visible:outline-brand"
          >
            <XIcon className="h-4 w-4" aria-hidden />
            Close
          </button>
        </form>
        <video
          ref={full}
          className="aspect-video w-full rounded-2xl bg-ink"
          poster={video.poster}
          controls
          playsInline
          preload="none"
          aria-describedby={descriptionId}
        >
          <source src={video.full} type="video/mp4" />
          <a href={video.full}>Download the {name} demo video</a>
        </video>
      </dialog>
    </>
  );
}
