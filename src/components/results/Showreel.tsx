"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { SHOWREEL, type Clip } from "@/lib/showreel";

const ARROW =
  "flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink disabled:pointer-events-none disabled:text-line";

function label(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

/**
 * One clip, built like a project card: flat on paper, hairline neighbours,
 * flame accent, and the shot doing the talking.
 *
 * Native controls only appear once the clip has been started. Before that the
 * poster carries a single play target, so a strip of fourteen cards is not a
 * strip of fourteen browser control bars.
 */
function VideoCard({
  clip,
  register,
  onPlay,
  wide = false,
}: {
  clip: Clip;
  register: (el: HTMLVideoElement | null) => void;
  onPlay: (el: HTMLVideoElement) => void;
  wide?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    void video.current?.play();
  };

  return (
    <figure
      data-reel
      className={`group flex flex-col bg-paper p-5 transition-colors duration-400 hover:bg-paper-2 ${
        wide ? "" : "w-[15.5rem] shrink-0 snap-start sm:w-[17rem]"
      }`}
    >
      <div
        className="relative overflow-hidden bg-ink"
        style={{ aspectRatio: clip.vertical ? "9 / 16" : "16 / 9" }}
      >
        <video
          ref={(el) => {
            video.current = el;
            register(el);
          }}
          onPlay={(e) => onPlay(e.currentTarget)}
          src={`/videos/${clip.file}.mp4`}
          poster={`/videos/${clip.file}.jpg`}
          controls={started}
          preload="none"
          playsInline
          className="h-full w-full object-contain transition-opacity duration-500 group-hover:opacity-95"
        >
          Your browser cannot play this video.
        </video>

        {!started && (
          <button
            type="button"
            onClick={start}
            data-cursor="Play"
            aria-label={`Play ${clip.client}: ${clip.title}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-flame text-paper transition-transform duration-400 group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" strokeWidth={0} aria-hidden />
            </span>
          </button>
        )}
      </div>

      <div className="t-mono mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-mist">
        <span className="text-flame">{clip.vertical ? "Vertical" : "Widescreen"}</span>
        <span>{label(clip.seconds)}</span>
      </div>
      <h3 className="t-display mt-3 text-[1.125rem] text-ink">{clip.client}</h3>
      <figcaption className="mt-2 text-[0.9375rem] leading-relaxed text-ink-3">
        {clip.title}
      </figcaption>
    </figure>
  );
}

/**
 * The video work: vertical cuts on a rail, widescreen ones below.
 *
 * Only ever one soundtrack. Every clip reports to the same registry and
 * starting one pauses the rest, so a visitor who opens a second card while
 * scrolling does not end up hunting for which one is talking. Pausing rather
 * than muting: a muted clip left running still pulls video down behind a
 * silent picture.
 */
export default function Showreel() {
  const videos = useRef<HTMLVideoElement[]>([]);
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const register = useCallback((el: HTMLVideoElement | null) => {
    if (el && !videos.current.includes(el)) videos.current.push(el);
  }, []);

  const solo = useCallback((started: HTMLVideoElement) => {
    for (const other of videos.current) {
      if (other !== started && !other.paused) other.pause();
    }
  }, []);

  // Arrows go dim at the ends rather than staying lit and doing nothing.
  const readEdges = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    readEdges();
    window.addEventListener("resize", readEdges);
    return () => window.removeEventListener("resize", readEdges);
  }, [readEdges]);

  // By the visible width, so the step still makes sense when the breakpoint
  // changes how many cards are on screen.
  const nudge = (direction: 1 | -1) =>
    rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.8, behavior: "smooth" });

  const vertical = SHOWREEL.filter((c) => c.vertical);
  const wide = SHOWREEL.filter((c) => !c.vertical);

  return (
    <>
      <div className="mt-8 flex items-end justify-between gap-4 border-t border-line pt-6">
        <p className="t-mono text-ink-3">{vertical.length} vertical cuts</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            disabled={edge.start}
            aria-label="Scroll back"
            className={ARROW}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            disabled={edge.end}
            aria-label="Scroll forward"
            className={ARROW}
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        onScroll={readEdges}
        role="region"
        aria-label="Vertical cuts"
        tabIndex={0}
        className="no-scrollbar mt-px flex snap-x snap-mandatory gap-px overflow-x-auto bg-line scroll-smooth"
      >
        {vertical.map((clip) => (
          <VideoCard key={clip.file} clip={clip} register={register} onPlay={solo} />
        ))}
      </div>

      {wide.length ? (
        <div className="mt-12">
          <p className="t-mono border-t border-line pt-6 text-ink-3">{wide.length} widescreen</p>
          <div className="mt-px grid gap-px bg-line md:grid-cols-2">
            {wide.map((clip) => (
              <VideoCard key={clip.file} clip={clip} register={register} onPlay={solo} wide />
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
