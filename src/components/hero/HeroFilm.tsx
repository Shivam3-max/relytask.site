"use client";

import Link from "next/link";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { FILM, FILM_WIDE, afterLoad, chapterAt, type ChapterId } from "@/lib/heroFilm";

type Props = {
  /** Motion allowed and the hero is on screen. */
  play: boolean;
  /** Motion allowed at all (false → poster + a play button). */
  autoload: boolean;
  /** Lets the page jump the film to a chapter. */
  handle?: Ref<{ seek: (t: number) => void }>;
  onChapter: (id: ChapterId) => void;
  onStarted: () => void;
};

const WIDE_MQ = "(min-width: 768px)";

/**
 * The hero is the film, edge to edge. Laptops and desktops get the 16:9 cut,
 * phones the square cut. The poster (~20 KB) is a plain <picture> so the
 * server can pick the right one; the film itself only starts downloading once
 * the page has loaded and the browser is idle. Its backdrop fades to #fbfbfd
 * at every edge, so the letterbox is invisible.
 *
 * Browsers only autoplay muted video, so the film starts silent (the words
 * are on screen anyway). "Sound on" restarts it from the top with the voice,
 * plays it once, then goes back to silent looping.
 */
export default function HeroFilm({ play, autoload, handle, onChapter, onStarted }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const last = useRef<ChapterId>("intro");
  const [src, setSrc] = useState<string | null>(null);
  const [optIn, setOptIn] = useState(false);
  const [shown, setShown] = useState(false);
  const [sound, setSound] = useState(false);

  const pick = () => (window.matchMedia(WIDE_MQ).matches ? FILM_WIDE.src : FILM.src);

  useEffect(() => {
    if (!autoload || src) return;
    return afterLoad(() => setSrc(pick()));
  }, [autoload, src]);

  const shouldPlay = !!src && (play || optIn);
  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    if (shouldPlay) v.play().catch(() => {});
    else v.pause();
  }, [shouldPlay, src]);

  const toggleSound = () => {
    const v = video.current;
    if (!src) {
      setOptIn(true);
      setSound(true);
      setSrc(pick());
      return;
    }
    if (!v) return;
    if (sound) {
      v.muted = true;
      setSound(false);
      return;
    }
    v.currentTime = 0;
    v.muted = false;
    setOptIn(true);
    setSound(true);
    v.play().catch(() => {});
  };

  useImperativeHandle(handle, () => ({
    seek(t: number) {
      setOptIn(true);
      if (!src) {
        setSrc(pick());
        return;
      }
      if (video.current) video.current.currentTime = t + 0.02;
    },
  }), [src]);

  return (
    <div className="relative w-full overflow-hidden bg-[#fbfbfd] aspect-square md:aspect-auto md:h-[min(calc(100svh-var(--nav-h)),56.25vw)]">
      <picture>
        <source media={WIDE_MQ} srcSet={FILM_WIDE.poster} />
        <img
          src={FILM.poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${shown ? "opacity-0" : "opacity-100"}`}
        />
      </picture>

      <video
        ref={video}
        src={src ?? undefined}
        muted={!sound}
        loop={!sound}
        playsInline
        preload="none"
        disablePictureInPicture
        aria-label="RelyTask in 50 seconds: one growth team for marketing, outreach and technology, measured by return"
        onEnded={(e) => {
          // Heard it once with sound: back to silent looping.
          setSound(false);
          e.currentTarget.currentTime = 0;
          e.currentTarget.play().catch(() => {});
        }}
        onPlaying={() => {
          setShown(true);
          onStarted();
        }}
        onTimeUpdate={(e) => {
          const id = chapterAt(e.currentTarget.currentTime);
          if (id !== last.current) {
            last.current = id;
            onChapter(id);
          }
        }}
        className="absolute inset-0 h-full w-full object-contain"
      />

      {!src && !autoload && (
        <button
          type="button"
          onClick={() => {
            setOptIn(true);
            setSrc(pick());
          }}
          className="absolute inset-0 flex items-center justify-center"
          aria-label="Play the film"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-paper shadow-xl transition-transform hover:scale-105">
            <Play className="ml-1 h-6 w-6" fill="currentColor" />
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={sound}
        className="absolute right-[var(--gutter)] top-4 inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-4 py-2.5 text-[0.8125rem] font-medium text-ink shadow-[0_12px_30px_-16px_rgba(20,24,43,0.5)] backdrop-blur transition-colors duration-300 hover:border-flame hover:text-flame md:top-6"
      >
        {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        {sound ? "Sound off" : "Sound on"}
      </button>

      <Link
        href="/contact"
        className="absolute left-[var(--gutter)] bottom-6 hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.8125rem] font-medium text-paper shadow-[0_18px_40px_-18px_rgba(20,24,43,0.7)] transition-colors duration-300 hover:bg-flame md:inline-flex"
      >
        Start a project <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
