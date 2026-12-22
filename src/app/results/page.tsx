import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Gauge, Info, Lock, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";
import GrowthChart from "@/components/results/GrowthChart";
import Showreel from "@/components/results/Showreel";
import { RESULTS } from "@/lib/results";
import { clipCount, clientCount } from "@/lib/showreel";

export const metadata: Metadata = {
  title: "Results",
  description:
    "What RelyTask's work changed for the businesses that commissioned it — growth, speed and reach, measured.",
  alternates: { canonical: "/results" },
};

const PROOF = [
  { Icon: TrendingUp, title: "Measured, Not Claimed", body: "Every figure traces to the client's own analytics" },
  { Icon: Lock, title: "Client-Owned Data", body: "Revenue stays private unless they share it" },
  { Icon: Gauge, title: "Shipped and Live", body: "Results from software running in production" },
  { Icon: BadgeCheck, title: "Verifiable", body: "Named clients link to the real site" },
];

const featured = RESULTS.filter((r) => r.featured);
const rest = RESULTS.filter((r) => !r.featured);

export default function ResultsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line bg-[linear-gradient(176deg,#ffffff_0%,#f5f8ff_42%,#eef3fd_100%)] pt-[calc(var(--nav-h)+2.75rem)] pb-9 md:pb-11">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.55),rgba(255,122,24,0)_68%)] blur-2xl" />
          <div className="absolute -right-24 -bottom-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,96,11,0.42),rgba(244,96,11,0)_70%)] blur-2xl" />
          <div
            className="absolute top-12 right-[4%] hidden h-28 w-44 opacity-45 lg:block"
            style={{
              backgroundImage: "radial-gradient(circle, var(--color-ink-3) 1.1px, transparent 1.1px)",
              backgroundSize: "13px 13px",
            }}
          />
        </div>

        <div style={{ paddingInline: "var(--gutter)" }}>
          <Reveal className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[0.8125rem] font-semibold text-flame shadow-[0_6px_18px_-10px_rgba(20,24,43,0.35)]">
              <TrendingUp className="h-4 w-4" strokeWidth={2} aria-hidden />
              Results
            </p>

            <h1 className="mx-auto mt-6 max-w-[22ch] font-[family-name:var(--font-display)] text-[clamp(2.25rem,6.4vw,4.5rem)] leading-[1.03] font-extrabold tracking-[-0.035em] text-ink">
              What the work{" "}
              <span className="relative whitespace-nowrap text-flame">
                actually changed.
                <svg
                  aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none"
                  className="absolute -bottom-[0.1em] left-0 h-[0.2em] w-full text-flame-2"
                >
                  <path d="M3 8.4C58 3.2 128 1.8 297 4.6" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Not awards, not a follower count. What moved for the businesses
              that commissioned the work — and how far.
            </p>
          </Reveal>

          <Reveal stagger="[data-proof]" delay={0.12} className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF.map(({ Icon, title, body }, i) => (
              <div key={title} data-proof className={`flex items-center gap-3 px-1 lg:justify-center ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-flame">
                  <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
                </span>
                <span className="text-left">
                  <span className="block text-[0.9375rem] font-bold tracking-tight text-ink">{title}</span>
                  <span className="block text-[0.8125rem] leading-snug text-ink-3">{body}</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Featured results ──────────────────────────────────── */}
      {featured.map((r, i) => (
        <section
          key={r.slug}
          className={i ? "border-t border-line py-12 md:py-16" : "py-12 md:py-16"}
          style={{ paddingInline: "var(--gutter)" }}
        >
          <Reveal
            className={`grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] ${
              // Alternate the chart's side so two stacked cases do not read as
              // one long column of the same layout.
              i % 2 ? "lg:[&>figure]:order-first" : ""
            }`}
          >
            <div>
              <p className="t-mono text-ink-3">{r.client}</p>
              <span className="mt-2 block h-[3px] w-11 rounded-full bg-flame" />

              {r.from && r.to ? (
                <p className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,5vw,3rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-ink-3">
                    {r.from}
                  </span>
                  {/* Arrow in the body font: the display face has no glyph for it. */}
                  <span aria-hidden className="text-[clamp(1.25rem,3.5vw,2rem)] leading-none text-flame">&rarr;</span>
                  <span className="sr-only">to</span>
                  <span className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7.5vw,4.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-flame">
                    {r.to}
                  </span>
                </p>
              ) : (
                <p className="mt-7 font-[family-name:var(--font-display)] text-[clamp(2.75rem,9vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-flame">
                  {r.value}
                </p>
              )}
              <p className="mt-4 max-w-[24ch] text-[1.0625rem] leading-snug font-semibold tracking-tight text-ink">
                {r.unit}
              </p>
              {r.caveat ? (
                <p className="mt-3 inline-flex items-start gap-2 rounded-lg border border-line bg-paper-2 px-3 py-2 text-[0.8125rem] leading-snug text-ink-3">
                  <Info className="mt-[0.1rem] h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden />
                  {r.caveat}
                </p>
              ) : null}

              <h2 className="mt-8 max-w-[26ch] text-[clamp(1.25rem,2.6vw,1.75rem)] leading-tight font-bold tracking-tight text-ink">
                {r.headline}
              </h2>
              <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-2">{r.body}</p>

              <ul className="mt-6 space-y-2.5">
                {r.proof.map((line) => (
                  <li key={line} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-2">
                    <BadgeCheck className="mt-[0.2rem] h-[1.125rem] w-[1.125rem] shrink-0 text-flame" strokeWidth={1.9} aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>

              {r.anonymous ? (
                <p className="mt-7 flex items-start gap-2 text-[0.8125rem] leading-relaxed text-ink-3">
                  <Lock className="mt-[0.15rem] h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden />
                  Named at the client&rsquo;s discretion. This one asked not to be.
                </p>
              ) : null}

              {r.href ? (
                <Link
                  href={r.href}
                  className="mt-7 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-flame transition-opacity hover:opacity-70"
                >
                  See the project
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
                </Link>
              ) : null}
            </div>

            {r.curve ? <GrowthChart curve={r.curve} id={r.slug} /> : null}
          </Reveal>
        </section>
      ))}

      {/* ── Further results ───────────────────────────────────── */}
      {rest.length ? (
        <section className="border-t border-line py-12 md:py-16" style={{ paddingInline: "var(--gutter)" }}>
          <Reveal>
            <p className="t-mono text-ink-3">More results</p>
            <span className="mt-2 block h-[3px] w-11 rounded-full bg-flame" />
          </Reveal>

          <Reveal
            stagger="[data-result]"
            // The hairline grid is a bg-line container showing through the
            // gaps, so it needs cells to cover it: with a single result the
            // empty columns would paint as a grey slab.
            className={
              rest.length > 1
                ? "mt-8 grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3"
                : "mt-8 grid md:grid-cols-2 lg:grid-cols-3"
            }
          >
            {rest.map((r) => (
              <article key={r.slug} data-result className="flex flex-col bg-paper p-6 md:p-7">
                <p className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3rem)] leading-none font-extrabold tracking-[-0.04em] text-flame">
                  {r.value}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-snug font-semibold tracking-tight text-ink">{r.unit}</p>
                <p className="mt-4 flex-1 text-[0.875rem] leading-relaxed text-ink-2">{r.body}</p>
                <p className="t-mono mt-5 text-ink-3">{r.client}</p>
                {r.href ? (
                  <Link href={r.href} className="mt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-flame transition-opacity hover:opacity-70">
                    See the project
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </Link>
                ) : null}
              </article>
            ))}
            {/* Completes a ragged last row so the hairline grid stays
                rectangular. Only once there is a full row to be ragged
                about: two empty cells beside a lone card read as two
                results that failed to load. */}
            {rest.length > 3
              ? Array.from({ length: (3 - (rest.length % 3)) % 3 }).map((_, i) => (
                  <div key={`filler-${i}`} className="hidden bg-paper lg:block" />
                ))
              : null}
          </Reveal>
        </section>
      ) : null}

      {/* ── Video work ────────────────────────────────────────── */}
      <section className="border-t border-line py-12 md:py-16" style={{ paddingInline: "var(--gutter)" }}>
        <Reveal>
          <p className="t-mono text-ink-3">Work in motion</p>
          <span className="mt-2 block h-[3px] w-11 rounded-full bg-flame" />
          <p className="mt-5 max-w-[56ch] text-[1.0625rem] leading-relaxed text-ink-2">
            {clipCount} cuts for {clientCount} clients — product films, factory
            floors, brand drops and travel. Nothing plays until you press it.
          </p>
        </Reveal>
        <Showreel />
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="border-t border-line py-14 md:py-20" style={{ paddingInline: "var(--gutter)" }}>
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="t-display max-w-[18ch] text-[clamp(1.75rem,4.5vw,3rem)] text-ink">
              Want a result like this?
            </h2>
            <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-3">
              Tell us what is actually going wrong. We will tell you what we
              would do about it, and roughly what it costs, before you commit to
              anything.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.875rem] font-medium text-paper transition-colors duration-300 hover:bg-flame">
              Start a project
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
            </Link>
            <Link href="/it-projects" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-[0.875rem] font-medium text-ink transition-colors duration-300 hover:border-ink">
              See the projects
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
