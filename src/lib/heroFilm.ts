/**
 * Hero film. Rendered in Remotion from
 * "/Volumes/SANDISK/AI VIDEO EDITOR/remotion-env/src/RTVO.jsx" (entry-rt.jsx,
 * composition RTVO), with the voiceover and beat mixed in by ffmpeg
 * (work-relytask-hero/). If the film is re-cut, the chapter times below must
 * move with it: they are what keeps the pillar blocks in step with the picture.
 */

export type ChapterId = "intro" | "marketing" | "outreach" | "technology" | "results";

// Square crop of the same film (same timing) for phones.
export const FILM = {
  src: "/videos/hero/film-sq.mp4",
  poster: "/videos/hero/film-sq.webp",
  width: 720,
  height: 720,
};

// 16:9 cut for screens 768px and wider.
export const FILM_WIDE = {
  src: "/videos/hero/film.mp4",
  poster: "/videos/hero/film.webp",
  width: 1600,
  height: 900,
};

export const FILM_SECONDS = 50.8;

// Seconds into the film, taken from the voiceover word timings.
export const CHAPTERS: { id: ChapterId; label: string; start: number; end: number }[] = [
  { id: "intro", label: "Return", start: 0, end: 14.85 },
  { id: "marketing", label: "Marketing", start: 14.85, end: 18.9 },
  { id: "outreach", label: "Outreach", start: 18.9, end: 22.6 },
  { id: "technology", label: "Technology", start: 22.6, end: 28.3 },
  { id: "results", label: "Results", start: 28.3, end: FILM_SECONDS },
];

export const chapterAt = (t: number): ChapterId =>
  (CHAPTERS.find((c) => t < c.end) ?? CHAPTERS[CHAPTERS.length - 1]).id;

// Each pillar film shows one service for 40 frames, in PILLARS order.
export const SERVICE_SECONDS = 40 / 30;

export const pillarFilm = (id: string) => ({
  src: `/videos/hero/${id}.mp4`,
  poster: `/videos/hero/${id}.webp`,
});

/** False when the visitor asked for less motion or less data. */
export function motionAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData) return false;
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return false;
  return true;
}

/** Run once the page has finished loading and the main thread is idle. */
export function afterLoad(cb: () => void): () => void {
  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => !cancelled && cb(), { timeout: 1500 });
    else setTimeout(() => !cancelled && cb(), 300);
  };
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", run);
  };
}
