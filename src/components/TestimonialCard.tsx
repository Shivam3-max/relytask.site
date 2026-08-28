import type { Testimonial } from "@/lib/content";

/**
 * A testimonial with optional video. Videos are lazy — no autoplay, no
 * preloaded payload — so a wall of them costs nothing until one is played.
 *
 * Client clips are filmed vertically, so video always gets a 9:16 frame
 * regardless of the stored `aspect` (which stays authoritative for stills).
 * The frame is object-contain over ink: a portrait clip fills it exactly, and
 * anything shot landscape letterboxes instead of being cropped to its middle.
 */
export default function TestimonialCard({
  item,
  large = false,
}: {
  item: Testimonial;
  large?: boolean;
}) {
  // Role and company are separate fields but often say the same thing.
  const attribution = [...new Set([item.role, item.company].filter(Boolean))].join(", ");
  const isVideo = item.mediaType === "video";

  const media = !item.mediaUrl ? null : isVideo ? (
    <div
      className="relative mx-auto w-full overflow-hidden bg-ink"
      style={{ aspectRatio: "9 / 16" }}
    >
      <video
        src={item.mediaUrl}
        poster={item.posterUrl ?? undefined}
        controls
        preload="none"
        playsInline
        className="h-full w-full object-contain"
      >
        Your browser cannot play this video.
      </video>
    </div>
  ) : (
    <div
      className="relative overflow-hidden bg-ink"
      style={{ aspectRatio: item.aspect.replace("/", " / ") }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.mediaUrl}
        alt={`${item.name}${attribution ? `, ${attribution}` : ""}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
  );

  const caption = (
    <figcaption className={`t-mono text-ink-3 ${item.quote ? "mt-6" : ""}`}>
      {item.name}
      {attribution && <span className="text-mist"> · {attribution}</span>}
      {isVideo && <span className="ml-3 text-flame">Video</span>}
    </figcaption>
  );

  /* Featured: the clip sits beside the quote rather than above it. A 9:16
     video spanning the full content width would be several screens tall. */
  if (large && media) {
    return (
      <figure className="grid items-center gap-0 bg-paper md:grid-cols-[minmax(0,20rem)_1fr]">
        <div className="p-5 md:p-7">
          <div className="mx-auto w-full max-w-[20rem]">{media}</div>
        </div>
        <div className="p-6 pt-0 md:p-10 md:pl-4">
          {item.quote && (
            <blockquote className="t-display text-[clamp(1.375rem,3vw,2.25rem)] leading-[1.2] text-ink">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          )}
          {caption}
        </div>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col bg-paper">
      {media &&
        (isVideo ? (
          /* Held to a phone-ish width and centred, so a portrait tile does not
             stretch to the full column and tower over the text beneath it. */
          <div className="px-5 pt-5">
            <div className="mx-auto w-full max-w-[15.5rem]">{media}</div>
          </div>
        ) : (
          media
        ))}

      <div className={item.mediaUrl ? "p-6 md:p-7" : "p-7 md:p-8"}>
        {item.quote && (
          <blockquote
            className={
              large
                ? "t-display text-[clamp(1.375rem,3vw,2.25rem)] leading-[1.2] text-ink"
                : "text-[1.0625rem] leading-relaxed text-ink"
            }
          >
            &ldquo;{item.quote}&rdquo;
          </blockquote>
        )}
        {caption}
      </div>
    </figure>
  );
}
