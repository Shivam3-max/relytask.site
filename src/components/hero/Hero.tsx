"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import HeroFilm from "./HeroFilm";
import PillarBlock from "./PillarBlock";
import { PILLARS } from "@/lib/services";
import { CHAPTERS, motionAllowed, type ChapterId } from "@/lib/heroFilm";

/**
 * The hero is one piece: the main film (voiced, ROI first) conducts, the
 * three pillar blocks follow. While the film is on Marketing the Marketing
 * block lights up and plays, then Outreach, then Technology; on the opening
 * and the results all three play together. Hovering a block takes over until the pointer
 * leaves.
 */
const noSubscribe = () => () => {};

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const touched = useRef(0);
  const [chapter, setChapter] = useState<ChapterId>("intro");
  const [hovered, setHovered] = useState<string | null>(null);
  const [inView, setInView] = useState(true);
  const [started, setStarted] = useState(false);

  // Client-only preference read; the server renders the poster-only state.
  const motion = useSyncExternalStore(noSubscribe, motionAllowed, () => false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".stage-in", { opacity: 0, duration: 0.9, ease: "power2.out", clearProps: "opacity" })
        .from(".block-in", { opacity: 0, y: 30, duration: 0.9, stagger: 0.1, clearProps: "transform,opacity" }, "-=0.8");
    }, root);
    return () => ctx.revert();
  }, []);

  const live: string = hovered ?? (chapter === "results" || chapter === "intro" ? "all" : chapter);

  // On phones the blocks sit in a swipe row: bring the active one into view,
  // unless the visitor swiped it themselves in the last few seconds.
  useEffect(() => {
    const r = rail.current;
    if (!r || live === "all" || r.scrollWidth <= r.clientWidth + 4) return;
    if (Date.now() - touched.current < 5000) return;
    const i = PILLARS.findIndex((p) => p.id === live);
    const card = r.children[i] as HTMLElement | undefined;
    if (card) r.scrollTo({ left: card.offsetLeft - (r.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, [live]);

  const onChapter = useCallback((id: ChapterId) => setChapter(id), []);
  const onStarted = useCallback(() => setStarted(true), []);
  const film = useRef<{ seek: (t: number) => void }>(null);
  const onSelect = useCallback((id: string) => {
    const c = CHAPTERS.find((x) => x.id === id);
    if (!c) return;
    setChapter(c.id);
    film.current?.seek(c.start);
  }, []);

  return (
    <section ref={root} className="relative pt-[var(--nav-h)]">
      {/* The film carries the message; the words stay in the page for search and screen readers. */}
      <h1 className="sr-only">We build demand. And the system that holds it.</h1>
      <p className="sr-only">
        RelyTask is one team for marketing, outreach and technology: content and campaigns that create
        attention, outbound that puts you in the room, and software that catches every lead.
      </p>

      <div className="stage-in">
        <HeroFilm play={motion && inView} autoload={motion} handle={film} onChapter={onChapter} onStarted={onStarted} />
      </div>

      {/* ── Three pillars, in step with the film ──────────── */}
      <div className="relative z-10 pt-6 pb-14 md:pt-8 md:pb-20">
        <div
          ref={rail}
          onTouchStart={() => (touched.current = Date.now())}
          onPointerDown={() => (touched.current = Date.now())}
          className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 pb-4 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible"
          style={{ paddingInline: "var(--gutter)", scrollPaddingInline: "var(--gutter)" }}
        >
          {PILLARS.map((p) => (
            <PillarBlock
              key={p.id}
              pillar={p}
              active={live === "all" || live === p.id}
              dim={live !== "all" && live !== p.id}
              load={started}
              inView={inView}
              onHover={setHovered}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
