import { SHOWREEL } from "@/lib/showreel";

function label(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

/**
 * The video work, as a gallery.
 *
 * Every clip is `preload="none"` behind a poster, exactly as the testimonial
 * cards do it: fourteen videos that each pulled a payload on scroll would cost
 * the visitor tens of megabytes before they asked for anything.
 *
 * Landscape cuts take two columns so they are not letterboxed into a 9:16
 * slot, which is how they were framed to be watched.
 */
export default function Showreel() {
  return (
    <div className="mt-8 grid grid-cols-2 items-start gap-4 md:grid-cols-3 lg:grid-cols-4">
      {SHOWREEL.map((clip) => (
        <figure
          key={clip.file}
          className={`overflow-hidden rounded-2xl border border-line bg-paper ${
            clip.vertical ? "" : "col-span-2"
          }`}
        >
          <div
            className="relative w-full overflow-hidden bg-ink"
            style={{ aspectRatio: clip.vertical ? "9 / 16" : "16 / 9" }}
          >
            <video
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
  );
}
