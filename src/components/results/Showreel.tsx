"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { CATEGORIES, SHOWREEL, type Category } from "@/lib/showreel";

function label(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m ? `${m}:${String(s).padStart(2, "0")}` : `0:${String(s).padStart(2, "0")}`;
}

// Opens on a short, punchy cut rather than whichever clip happens to be first.
const START = Math.max(0, SHOWREEL.findIndex((c) => c.file === "fabrizo-naruto-v2-kurama-nine-tails"));

const ROUND =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-paper transition-colors duration-300 hover:border-white/50 hover:bg-white/5";

/**
 * The video work as a screening room: one stage, one playlist.
 *
 * A single <video> means a single soundtrack by construction, and only the
 * chosen clip ever downloads; the playlist is posters only. Once a visitor
 * has pressed play, choosing another clip (or reaching the end of one)
 * carries straight on to the next, so the reel can be watched end to end.
 */
export default function Showreel() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [index, setIndex] = useState(START);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const clip = SHOWREEL[index];

  const list = useMemo(() => {
    const all = SHOWREEL.map((c, i) => ({ c, i }));
    return filter === "All" ? all : all.filter((x) => x.c.category === filter);
  }, [filter]);

  const choose = (i: number, play: boolean) => {
    setIndex(i);
    setPlaying(play);
  };

  const step = (d: 1 | -1) => {
    if (!list.length) return;
    const pos = list.findIndex((x) => x.i === index);
    const next = list[(pos + d + list.length) % list.length];
    choose(next.i, playing);
  };

  const pickFilter = (f: Category | "All") => {
    setFilter(f);
    const first = SHOWREEL.findIndex((c) => f === "All" || c.category === f);
    if (f !== "All" && first >= 0 && SHOWREEL[index].category !== f) choose(first, false);
  };

  // The stage remounts per clip; start it once it exists if the visitor is watching.
  useEffect(() => {
    if (playing) void video.current?.play().catch(() => setPlaying(false));
  }, [index, playing]);

  // Keep the chosen clip in view in the playlist, without moving the page.
  useEffect(() => {
    const el = rail.current;
    const item = el?.querySelector<HTMLElement>(`[data-i="${index}"]`);
    if (!el || !item) return;
    if (el.scrollWidth > el.clientWidth + 4) {
      el.scrollTo({ left: item.offsetLeft - el.clientWidth / 2 + item.clientWidth / 2, behavior: "smooth" });
    } else if (el.scrollHeight > el.clientHeight + 4) {
      const top = item.offsetTop - el.offsetTop;
      if (top < el.scrollTop || top + item.clientHeight > el.scrollTop + el.clientHeight) {
        el.scrollTo({ top: top - 8, behavior: "smooth" });
      }
    }
  }, [index, filter]);

  const poster = `/videos/${clip.file}.jpg`;

  return (
    <div className="mt-10">
      {/* ── Filters ── */}
      <div role="tablist" aria-label="Filter the films" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {(["All", ...CATEGORIES] as const).map((f) => {
          const count = f === "All" ? SHOWREEL.length : SHOWREEL.filter((c) => c.category === f).length;
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pickFilter(f)}
              className={`shrink-0 rounded-full px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-300 ${
                on ? "bg-paper text-ink" : "border border-white/15 text-paper/75 hover:border-white/40 hover:text-paper"
              }`}
            >
              {f} <span className={on ? "text-ink-3" : "text-paper/40"}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10">
        {/* ── Stage ── */}
        <div>
          <div className="relative isolate flex items-center justify-center overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 lg:h-[min(74vh,640px)]">
            {/* The clip's own poster, blurred, so a vertical cut sits in its colours, not in black bars. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={`bg-${clip.file}`}
              src={`/videos/thumbs/${clip.file}.webp`}
              alt=""
              aria-hidden
              className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-45 blur-3xl"
            />
            <div
              className={clip.vertical ? "relative h-[min(68svh,600px)] py-0 lg:h-full" : "relative w-full"}
              style={{ aspectRatio: clip.vertical ? "9 / 16" : "16 / 9" }}
            >
              <video
                key={clip.file}
                ref={video}
                src={`/videos/${clip.file}.mp4`}
                poster={poster}
                controls={playing}
                preload={playing ? "auto" : "none"}
                playsInline
                onPlay={() => setPlaying(true)}
                onEnded={() => step(1)}
                className="h-full w-full bg-black object-contain"
              >
                Your browser cannot play this video.
              </video>

              {!playing && (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  data-cursor="Play"
                  aria-label={`Play ${clip.client}: ${clip.title}`}
                  className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/45 via-transparent to-transparent"
                >
                  <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-flame text-paper shadow-[0_12px_40px_-8px_rgba(244,96,11,0.75)] transition-transform duration-400 group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" strokeWidth={0} aria-hidden />
                  </span>
                  <span className="t-mono absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-paper/85">
                    Watch with sound
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="t-mono text-flame-2">{clip.category}</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.375rem,3vw,1.875rem)] leading-tight font-extrabold tracking-[-0.02em] text-paper">
                {clip.client}
              </h3>
              <p className="mt-1 text-[1rem] leading-snug text-paper/70">{clip.title}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {[clip.vertical ? "Vertical 9:16" : "Widescreen 16:9", label(clip.seconds), ...clip.craft].map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[0.75rem] text-paper/80">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous film" className={ROUND}>
                <ChevronLeft className="h-5 w-5" strokeWidth={1.9} aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next film" className={ROUND}>
                <ChevronRight className="h-5 w-5" strokeWidth={1.9} aria-hidden />
              </button>
            </div>
          </div>
        </div>

        {/* ── Playlist ── */}
        <div className="min-w-0">
          <p className="t-mono text-paper/50">
            {list.length} {list.length === 1 ? "film" : "films"} · tap to play
          </p>
          <ul
            ref={rail}
            data-lenis-prevent
            aria-label="Films"
            className="scrollbar-none relative mt-4 flex snap-x gap-3 overflow-x-auto pb-1 lg:h-[min(74vh,640px)] lg:snap-none lg:flex-col lg:gap-1 lg:overflow-x-hidden lg:overflow-y-auto lg:pr-1"
          >
            {list.map(({ c, i }) => {
              const on = i === index;
              return (
                <li key={c.file} data-i={i} className="w-[7.25rem] shrink-0 snap-start sm:w-[8.5rem] lg:w-auto">
                  <button
                    type="button"
                    onClick={() => choose(i, true)}
                    aria-current={on}
                    className={`group flex w-full flex-col gap-2.5 rounded-xl p-1.5 text-left transition-colors duration-300 lg:flex-row lg:items-center lg:gap-4 lg:p-2 ${
                      on ? "bg-white/[0.09]" : "hover:bg-white/[0.05]"
                    }`}
                  >
                    <span
                      className={`relative block aspect-[9/16] w-full overflow-hidden rounded-lg bg-black lg:w-[2.75rem] lg:shrink-0 ${
                        on ? "ring-2 ring-flame" : "ring-1 ring-white/10"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/videos/thumbs/${c.file}.webp`}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-1 bottom-1 rounded bg-black/75 px-1.5 py-0.5 text-[0.625rem] font-medium text-paper lg:hidden">
                        {label(c.seconds)}
                      </span>
                      {on && playing ? (
                        <span className="absolute inset-x-0 top-1.5 mx-auto w-max rounded-full bg-flame px-2 py-0.5 text-[0.5625rem] font-bold tracking-wider text-paper uppercase">
                          Playing
                        </span>
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`t-mono block truncate !text-[0.625rem] ${on ? "text-flame-2" : "text-paper/45"}`}>
                        {c.client}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[0.8125rem] leading-snug text-paper/90 lg:text-[0.9375rem]">
                        {c.title}
                      </span>
                      <span className="mt-1 hidden text-[0.75rem] text-paper/45 lg:block">
                        {label(c.seconds)} · {c.vertical ? "Vertical" : "Widescreen"}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
