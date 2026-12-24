"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Pillar } from "@/lib/services";
import { SERVICE_SECONDS, pillarFilm } from "@/lib/heroFilm";

type Props = {
  pillar: Pillar;
  /** This pillar is the one the film (or the pointer) is on. */
  active: boolean;
  /** Another pillar is active: step back. */
  dim: boolean;
  /** Allowed to fetch its film (main film started, motion allowed). */
  load: boolean;
  /** Hero on screen. */
  inView: boolean;
  onHover: (id: string | null) => void;
  /** Clicked the film: jump the hero film to this pillar's chapter. */
  onSelect: (id: string) => void;
};

/**
 * One pillar: a short film that rolls through every service, and a caption
 * under it that follows the film, so the service on screen is always one
 * click away. The film (~300 KB) is fetched only once the main film is
 * playing and this card is near the viewport, and plays only while active.
 */
export default function PillarBlock({ pillar, active, dim, load, inView, onHover, onSelect }: Props) {
  const card = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [idx, setIdx] = useState(0);
  const film = pillarFilm(pillar.id);
  const src = load && near ? film.src : undefined;

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    if (active && inView) v.play().catch(() => {});
    else v.pause();
  }, [active, inView, src]);

  const svc = pillar.services[Math.min(idx, pillar.services.length - 1)];

  return (
    <article
      ref={card}
      onMouseEnter={() => onHover(pillar.id)}
      onMouseLeave={() => onHover(null)}
      className={`block-in group relative w-[84%] shrink-0 snap-center overflow-hidden rounded-[1.4rem] border bg-white transition-all duration-500 ease-[var(--ease-out-soft)] md:w-auto ${
        active
          ? "-translate-y-1 border-ink/70 shadow-[0_0_0_6px_rgba(244,96,11,0.08),0_34px_60px_-36px_rgba(20,24,43,0.55)]"
          : "border-line shadow-[0_20px_40px_-36px_rgba(20,24,43,0.4)]"
      } ${dim ? "md:opacity-70" : ""}`}
    >
      <button
        type="button"
        onClick={() => onSelect(pillar.id)}
        aria-label={`Play the ${pillar.name} chapter of the film`}
        className="relative block w-full cursor-pointer bg-paper-2"
        style={{ aspectRatio: "16 / 10" }}
      >
        <video
          ref={video}
          src={src}
          poster={film.poster}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onLoadedMetadata={(e) => {
            // Poster is frame 0.8s: start there so nothing jumps.
            if (e.currentTarget.currentTime < 0.8) e.currentTarget.currentTime = 0.8;
          }}
          onTimeUpdate={(e) => setIdx(Math.floor(e.currentTarget.currentTime / SERVICE_SECONDS))}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span
          className={`absolute top-0 left-0 h-[3px] bg-flame transition-[width] duration-700 ${active ? "w-full" : "w-0"}`}
          aria-hidden
        />
      </button>

      <div className="border-t border-line px-4 pt-3.5 pb-4 sm:px-5">
        <div className="flex items-baseline justify-between gap-3">
          <Link href={pillar.href} className="flex items-baseline gap-2">
            <span className="t-mono !text-[0.625rem] text-flame">{pillar.index}</span>
            <span className="t-display text-[1.3rem] text-ink transition-colors group-hover:text-flame">{pillar.name}</span>
          </Link>
          <Link href={pillar.href} className="t-mono shrink-0 !text-[0.625rem] text-ink-3 hover:text-ink">
            {pillar.services.length} services →
          </Link>
        </div>
        <Link
          key={svc.slug}
          href={`${pillar.href}/${svc.slug}`}
          className="mt-2 flex items-center gap-2 text-[0.8125rem] leading-snug text-ink-2 hover:text-ink"
          style={{ animation: "heroCaption 0.45s var(--ease-out-soft)" }}
        >
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${active ? "bg-flame" : "bg-mist"}`} />
          <span className="font-medium whitespace-nowrap">{svc.name}</span>
          <span className="truncate text-ink-3">· {svc.short}</span>
          <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-3" />
        </Link>
      </div>
    </article>
  );
}
