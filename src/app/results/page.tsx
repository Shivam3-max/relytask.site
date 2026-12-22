import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";
import Showreel from "@/components/results/Showreel";
import LogoWall from "@/components/results/LogoWall";
import SheetShowcase from "@/components/results/SheetShowcase";
import { RESULTS, type Result, type Shot } from "@/lib/results";
import { clipCount } from "@/lib/showreel";

export const metadata: Metadata = {
  title: "Results",
  description:
    "What RelyTask's work changed for the businesses that commissioned it — sales, traffic and reach, straight from their own dashboards. Plus the films we cut.",
  alternates: { canonical: "/results" },
};

const featured = RESULTS.filter((r) => r.featured);
const rest = RESULTS.filter((r) => !r.featured);

const STATS = [
  { value: "42×", label: "B2B sales", sub: "in 3 months" },
  { value: "258×", label: "D2C sales", sub: "in 4 months" },
  { value: "100+", label: "Brands", sub: "India · UAE · Canada · UK · USA" },
];

const GUTTER = { paddingInline: "var(--gutter)" } as const;

function SectionHead({ eyebrow, title, sub, dark = false }: { eyebrow: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <Reveal>
      <p className={`t-mono ${dark ? "text-flame-2" : "text-flame"}`}>{eyebrow}</p>
      <h2
        className={`mt-4 max-w-[22ch] font-[family-name:var(--font-display)] text-[clamp(1.875rem,4.6vw,3.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {sub ? (
        <p className={`mt-4 max-w-[56ch] text-[1.0625rem] leading-relaxed ${dark ? "text-paper/65" : "text-ink-2"}`}>{sub}</p>
      ) : null}
    </Reveal>
  );
}

function Screenshot({ shot, after, alt }: { shot: Shot; after: boolean; alt: string }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span
          className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.08em] uppercase ${
            after ? "bg-flame text-paper" : "border border-line bg-paper-2 text-ink-3"
          }`}
        >
          {after ? "After" : "Before"}
        </span>
        <span className="text-[0.875rem] font-semibold text-ink">{shot.label}</span>
        {shot.note ? <span className="text-[0.8125rem] text-ink-3">· {shot.note}</span> : null}
      </div>
      <div
        className={`overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-black shadow-[0_34px_60px_-34px_rgba(20,24,43,0.6)] ${
          after ? "ring-2 ring-flame/70 ring-offset-[3px] ring-offset-paper" : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} alt={alt} width={738} height={738} loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  );
}

function CaseStudy({ r, n }: { r: Result; n: number }) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-5 ${n % 2 ? "lg:order-last" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="t-mono mr-1 text-flame">Case {String(n + 1).padStart(2, "0")}</span>
          {r.tags?.map((t) => (
            <span key={t} className="rounded-full border border-line bg-paper px-3 py-1 text-[0.75rem] font-medium text-ink-2">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
          <span className="font-[family-name:var(--font-display)] text-[clamp(4.25rem,12vw,7.5rem)] leading-[0.8] font-extrabold tracking-[-0.055em] text-flame">
            {r.value}
          </span>
          <span className="mb-1.5 max-w-[12ch] text-[1.0625rem] leading-snug font-semibold tracking-tight text-ink">{r.unit}</span>
        </div>

        <h3 className="mt-6 max-w-[24ch] text-[clamp(1.375rem,2.6vw,1.75rem)] leading-tight font-bold tracking-tight text-ink">
          {r.headline}
        </h3>

        {r.from && r.to ? (
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <p className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-2.5">
              <span className="text-[1rem] font-semibold text-ink-3">{r.from}</span>
              <ArrowRight className="h-4 w-4 text-flame" strokeWidth={2.2} aria-label="to" />
              <span className="text-[1.125rem] font-bold text-ink">{r.to}</span>
            </p>
            {r.timeline ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.75rem] font-semibold text-paper">
                <Clock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                {r.timeline}
              </span>
            ) : null}
            {r.caveat ? <span className="text-[0.75rem] text-ink-3">{r.caveat}</span> : null}
          </div>
        ) : null}

        {r.arr ? (
          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-4 text-paper">
            <div>
              <p className="t-mono !text-[0.625rem] text-flame-2">Annual run rate</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.25rem)] leading-none font-extrabold tracking-[-0.03em]">
                {r.arr.value}
                <span className="ml-1.5 text-[0.875rem] font-semibold tracking-normal text-paper/55">/ yr</span>
              </p>
            </div>
            <p className="text-right text-[0.9375rem] font-semibold text-paper/80">{r.arr.usd.replace(" a year", "")}</p>
          </div>
        ) : null}

        {r.stats ? (
          <dl className="mt-4 grid grid-cols-3 gap-2">
            {r.stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-paper px-3 py-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[clamp(0.9375rem,1.6vw,1.125rem)] leading-tight font-bold tracking-tight text-ink">{s.value}</dd>
                <dd className="mt-1 text-[0.75rem] leading-snug text-ink-3">{s.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Reveal>

      {r.before && r.after ? (
        <Reveal delay={0.1} className="lg:col-span-7">
          <figure>
            <div className="relative grid gap-6 sm:grid-cols-2 sm:gap-5">
              <Screenshot shot={r.before} after={false} alt={`${r.client}: Shopify dashboard, ${r.before.label}`} />
              <Screenshot shot={r.after} after alt={`${r.client}: Shopify dashboard, ${r.after.label}`} />
              <span
                aria-hidden
                className="absolute top-[54%] left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame text-paper shadow-[0_10px_30px_-6px_rgba(244,96,11,0.7)] ring-4 ring-paper sm:flex"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={2.4} />
              </span>
            </div>
            <figcaption className="mt-3 text-[0.75rem] text-ink-3">
              Real Shopify dashboard · store name blurred
            </figcaption>
          </figure>
        </Reveal>
      ) : null}
    </article>
  );
}

export default function ResultsPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden border-b border-line bg-[linear-gradient(176deg,#ffffff_0%,#f7f9ff_50%,#eef3fd_100%)] pt-[calc(var(--nav-h)+2rem)] pb-12 lg:pt-[calc(var(--nav-h)+2.5rem)] lg:pb-14">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.45),rgba(255,122,24,0)_68%)] blur-2xl" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse at 30% 40%, black 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14" style={GUTTER}>
          {/* Copy */}
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[0.8125rem] font-semibold text-flame shadow-[0_6px_18px_-10px_rgba(20,24,43,0.35)]">
              <TrendingUp className="h-4 w-4" strokeWidth={2} aria-hidden />
              Results
            </p>

            <h1 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.6vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-ink">
              Growth you can{" "}
              <span className="relative whitespace-nowrap text-flame">
                see.
                <svg
                  aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none"
                  className="absolute -bottom-[0.08em] left-0 h-[0.18em] w-full text-flame-2"
                >
                  <path d="M3 8.4C58 3.2 128 1.8 297 4.6" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-[34ch] text-[1.125rem] leading-relaxed text-ink-2">
              Real numbers from real client dashboards.
            </p>

            <dl className="mt-8 grid max-w-[34rem] grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-paper/80 backdrop-blur-sm">
              {STATS.map((s) => (
                <div key={s.label} className="px-4 py-4 sm:px-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,3.6vw,2.5rem)] leading-none font-extrabold tracking-[-0.04em] text-flame">
                    {s.value}
                  </dd>
                  <dd className="mt-2 text-[0.875rem] font-bold text-ink">{s.label}</dd>
                  <dd className="mt-0.5 text-[0.75rem] leading-snug text-ink-3">{s.sub}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#cases" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.875rem] font-medium text-paper transition-colors duration-300 hover:bg-flame">
                See the case studies
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
              </a>
              <a href="#films" className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-6 py-3 text-[0.875rem] font-medium text-ink transition-colors duration-300 hover:border-ink">
                Watch our films
              </a>
            </div>
          </Reveal>

          {/* Proof collage: the two "after" dashboards, with the headline figures pinned on. */}
          <Reveal delay={0.1}>
            <div className="relative isolate h-[21rem] overflow-hidden rounded-[2rem] bg-ink sm:h-[26rem] lg:h-[min(31rem,calc(100svh-var(--nav-h)-5rem))]">
              <div aria-hidden className="absolute -top-24 -right-16 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,96,11,0.55),rgba(244,96,11,0)_70%)] blur-2xl" />
              <div aria-hidden className="absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(91,98,128,0.6),rgba(91,98,128,0)_70%)] blur-2xl" />

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/results/b2b-nov.webp"
                alt="B2B store Shopify dashboard, November 2026"
                className="absolute top-[13%] left-[5%] w-[50%] -rotate-[7deg] rounded-2xl ring-1 ring-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/results/fabrizo-dec.webp"
                alt="Dubai store Shopify dashboard, 1–18 December 2026"
                className="absolute top-[27%] right-[5%] w-[50%] rotate-[6deg] rounded-2xl ring-1 ring-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
              />

              <div className="absolute top-[6%] right-[6%] rounded-2xl bg-paper px-4 py-3 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)]">
                <p className="font-[family-name:var(--font-display)] text-[clamp(1.25rem,2.4vw,1.75rem)] leading-none font-extrabold tracking-[-0.03em] text-flame">
                  ₹2.16 Cr
                </p>
                <p className="mt-1 text-[0.6875rem] font-semibold text-ink-3 uppercase tracking-[0.08em]">B2B · ARR</p>
              </div>
              <div className="absolute bottom-[6%] left-[6%] rounded-2xl bg-flame px-4 py-3 text-paper shadow-[0_18px_40px_-14px_rgba(244,96,11,0.8)]">
                <p className="font-[family-name:var(--font-display)] text-[clamp(1.25rem,2.4vw,1.75rem)] leading-none font-extrabold tracking-[-0.03em]">
                  AED 235K
                </p>
                <p className="mt-1 text-[0.6875rem] font-semibold text-paper/80 uppercase tracking-[0.08em]">D2C · ARR</p>
              </div>
              <p className="t-mono absolute right-[6%] bottom-[7%] hidden !text-[0.625rem] text-paper/50 sm:block">
                Real Shopify dashboards
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Logo wall ─────────────────────────────────────────── */}
      <section className="py-16 md:py-20" style={GUTTER}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Brands we've worked with" title="Trusted across India, the UAE, Canada, the UK and the USA." />
        </div>
        <Reveal delay={0.08} className="mt-10">
          <LogoWall />
        </Reveal>
      </section>

      {/* ── Case studies ──────────────────────────────────────── */}
      <section id="cases" className="scroll-mt-[var(--nav-h)] border-t border-line bg-paper-2/60 py-16 md:py-24" style={GUTTER}>
        <SectionHead
          eyebrow="Case studies"
          title="Two stores. Before and after."
        />
        <div className="mt-14 space-y-20 md:mt-16 md:space-y-28">
          {featured.map((r, i) => (
            <CaseStudy key={r.slug} r={r} n={i} />
          ))}
        </div>
      </section>

      {/* ── Data & dashboards ────────────────────────────────── */}
      <section id="data" className="scroll-mt-[var(--nav-h)] border-t border-line py-16 md:py-24" style={GUTTER}>
        <SectionHead
          eyebrow="B2B outreach · data · dashboards"
          title="Sheets that run the business."
          sub="CRMs, outreach trackers and live dashboards, built in Google Sheets."
        />
        <Reveal delay={0.08}>
          <SheetShowcase />
        </Reveal>
      </section>

      {/* ── Further results ───────────────────────────────────── */}
      {rest.length ? (
        <section className="border-t border-line py-14 md:py-16" style={GUTTER}>
          <Reveal>
            <p className="t-mono text-flame">Also shipped</p>
          </Reveal>
          <Reveal stagger="[data-result]" className="mt-6 grid gap-4">
            {rest.map((r) => (
              <article key={r.slug} data-result className="grid gap-4 rounded-2xl border border-line bg-paper p-6 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] md:items-center md:gap-10 md:p-8">
                <p className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3rem)] leading-none font-extrabold tracking-[-0.04em] text-flame">
                  {r.value}
                </p>
                <div>
                  <p className="text-[1rem] leading-snug font-bold tracking-tight text-ink">{r.unit}</p>
                  <p className="t-mono mt-3 text-ink-3">{r.client}</p>
                </div>
                {r.href ? (
                  <Link href={r.href} className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-flame transition-opacity hover:opacity-70">
                    See the project
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </Link>
                ) : null}
              </article>
            ))}
          </Reveal>
        </section>
      ) : null}

      {/* ── Video work ────────────────────────────────────────── */}
      <section id="films" className="scroll-mt-[var(--nav-h)] relative isolate overflow-hidden bg-ink py-16 md:py-24" style={GUTTER}>
        <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(244,96,11,0.28),rgba(244,96,11,0)_70%)] blur-2xl" />
        <SectionHead
          dark
          eyebrow="Work in motion"
          title="Films we cut. Press play, sound on."
          sub={`${clipCount} films. Pick one and watch.`}
        />
        <Showreel />
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-14 md:py-20" style={GUTTER}>
        <Reveal className="flex flex-wrap items-end justify-between gap-8 rounded-3xl border border-line bg-[linear-gradient(135deg,#fff7f0_0%,#ffffff_60%)] p-8 md:p-12">
          <div>
            <h2 className="t-display max-w-[18ch] text-[clamp(1.75rem,4.5vw,3rem)] text-ink">
              Want a result like this?
            </h2>
            <p className="mt-4 max-w-[40ch] text-[0.9375rem] leading-relaxed text-ink-3">
              Tell us the problem. We&rsquo;ll tell you the plan and the cost before you commit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.875rem] font-medium text-paper transition-colors duration-300 hover:bg-flame">
              Start a project
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
            </Link>
            <Link href="/it-projects" className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-6 py-3 text-[0.875rem] font-medium text-ink transition-colors duration-300 hover:border-ink">
              See the projects
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
