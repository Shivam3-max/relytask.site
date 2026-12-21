"use client";

import { useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SHOWREEL } from "@/lib/showreel";

function label(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

/**
 * The video work: vertical cuts on a snapping rail, landscape ones below.
 *
 * Only ever one soundtrack. Every clip reports to the same registry, and
 * starting one pauses the rest — without that, a visitor who opens two reels
 * while scrolling hears both at once and has to hunt for which is which.
 * Pausing rather than muting, so the other clip is not quietly burning
 * bandwidth behind a silent picture.
 *
 * Clips stay preload="none" behind a poster, as on the testimonial cards:
 * fourteen videos that each pulled a payload on scroll would cost a visitor
 * tens of megabytes before they asked for anything.
 */
export default function Showreel() {
  const videos = useRef<HTMLVideoElement[]>([]);
  const rail = useRef<HTMLDivElement>(null);

  const register = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return;
    if (!videos.current.includes(el)) videos.current.push(el);
  }, []);

  const solo = useCallback((started: HTMLVideoElement) => {
    for (const other of videos.current) {
      if (other !== started && !other.paused) other.pause();
    }
  }, []);

  // By the visible width rather than a card width, so the step still makes
  // sense when the breakpoint changes how many cards are on screen.
  const nudge = (direction: 1 | -1) =>
    rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.8, behavior: "smooth" });

  const vertical = SHOWREEL.filter((c) => c.vertical);
  const landscape = SHOWREEL.filter((c) => !c.vertical);

  return (
    <>
      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="t-mono text-ink-3">{vertical.length} reels</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll reels left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll reels right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        role="region"
        aria-label="Vertical reels"
        tabIndex={0}
        className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
      >
        {vertical.map((clip) => (
          <figure
            key={clip.file}
            className="w-[15rem] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-paper sm:w-[16.5rem]"
          >
            <div className="relative w-full overflow-hidden bg-ink" style={{ aspectRatio: "9 / 16" }}>
              <video
                ref={register}
                onPlay={(e) => solo(e.currentTarget)}
                src={`/videos/${clip.file}.mp4`}
                poster={`/videos/${clip.file}.jpg`}
                controls
                preload="none"
                playsInline
                className="h-full w-full object-contain"
              >
                Your browser cannot play this video.
              </video>
            </div>
            <figcaption className="flex items-start justify-between gap-3 p-3.5">
              <span className="min-w-0">
                <span className="t-mono block truncate text-ink-3">{clip.client}</span>
                <span className="mt-1.5 block text-[0.875rem] leading-snug font-semibold tracking-tight text-ink">
                  {clip.title}
                </span>
              </span>
              <span className="t-mono shrink-0 text-ink-3">{label(clip.seconds)}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {landscape.length ? (
        <div className="mt-10">
          <p className="t-mono text-ink-3">Long form</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {landscape.map((clip) => (
              <figure key={clip.file} className="overflow-hidden rounded-2xl border border-line bg-paper">
                <div className="relative w-full overflow-hidden bg-ink" style={{ aspectRatio: "16 / 9" }}>
                  <video
                    ref={register}
                    onPlay={(e) => solo(e.currentTarget)}
                    src={`/videos/${clip.file}.mp4`}
                    poster={`/videos/${clip.file}.jpg`}
                    controls
                    preload="none"
                    playsInline
                    className="h-full w-full object-contain"
                  >
                    Your browser cannot play this video.
                  </video>
                </div>
                <figcaption className="flex items-start justify-between gap-3 p-3.5">
                  <span className="min-w-0">
                    <span className="t-mono block truncate text-ink-3">{clip.client}</span>
                    <span className="mt-1.5 block text-[0.875rem] leading-snug font-semibold tracking-tight text-ink">
                      {clip.title}
                    </span>
                  </span>
                  <span className="t-mono shrink-0 text-ink-3">{label(clip.seconds)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
