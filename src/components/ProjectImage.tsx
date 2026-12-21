import PlaceholderArt from "./PlaceholderArt";

/**
 * A project's homepage screenshot, or the generated placeholder art when there
 * is none yet.
 *
 * Deliberately a plain <img> rather than next/image. Hostinger's old glibc
 * already breaks Next's native SWC bindings there (the build falls back to
 * WASM), and next/image needs native `sharp` at runtime for optimisation —
 * a broken image on every card is a worse failure than serving our own
 * pre-sized files. scripts/shoot-projects.mjs writes a 1600w original and an
 * 800w companion, so the browser still downloads only what it needs.
 *
 * `framed` wraps the shot in a small browser chrome. Thirty-odd client sites
 * in thirty-odd visual styles otherwise read as a scrapbook; one consistent
 * frame makes them read as one body of work, and signals "this is a website"
 * without a caption.
 */
export default function ProjectImage({
  src,
  seed,
  label,
  ratio = "aspect-[4/3]",
  className = "",
  framed = false,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  src?: string | null;
  seed: number;
  label?: string;
  ratio?: string;
  className?: string;
  framed?: boolean;
  /** Skip lazy-loading for the first row, which is above the fold. */
  priority?: boolean;
  sizes?: string;
}) {
  if (!src) return <PlaceholderArt seed={seed} ratio={ratio} label={label} className={className} />;

  // The capture script writes "<name>.webp" alongside "<name>-sm.webp".
  const small = src.replace(/\.webp$/, "-sm.webp");
  const srcSet = src.endsWith(".webp") ? `${small} 800w, ${src} 1600w` : undefined;

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={label ? `${label} — homepage` : ""}
      width={1600}
      height={1000}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`${ratio} block w-full object-cover object-top ${framed ? "" : className}`}
    />
  );

  if (!framed) return img;

  return (
    <div className={`overflow-hidden border border-line bg-paper-2 ${className}`}>
      {/* Browser chrome: three dots and an address rail, drawn in the site's
          own hairline colours so it reads as part of the page, not a sticker. */}
      <div
        aria-hidden
        className="flex items-center gap-1.5 border-b border-line bg-paper px-3 py-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="ml-2 h-1.5 flex-1 rounded-full bg-line/60" />
      </div>
      {img}
    </div>
  );
}
