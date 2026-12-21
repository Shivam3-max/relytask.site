import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProjectImage from "@/components/ProjectImage";
import { getCaseStudies } from "@/lib/content";
import { PROJECT_TYPES, hasCaseStudy, typeFromSlug, typeSlug, type CaseStudy } from "@/lib/case-studies";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "IT Projects",
  description:
    "IT projects delivered by RelyTask — websites, e-commerce and Shopify stores, web apps, CRM and ERP builds, with the live link to each one.",
  alternates: { canonical: "/it-projects" },
};

export const dynamic = "force-dynamic";

/** Cards link to the detail page when there is one, otherwise straight to the live site. */
function destination(c: CaseStudy) {
  if (hasCaseStudy(c)) return { href: `/it-projects/${c.slug}`, label: "Read the case →", external: false };
  if (c.liveUrl) return { href: c.liveUrl, label: "Visit site ↗", external: true };
  return { href: `/it-projects/${c.slug}`, label: "View project →", external: false };
}

function Empty() {
  return (
    <section
      className="pt-[calc(var(--nav-h)+3rem)] pb-12 md:pb-16"
      style={{ paddingInline: "var(--gutter)" }}
    >
      <Reveal>
        <p className="t-eyebrow">IT projects</p>
        <h1 className="t-display mt-5 max-w-[15ch] text-[clamp(2.5rem,8.5vw,6.5rem)] text-ink">
          Software we built, <span className="grad-flame">and what it changed.</span>
        </h1>
        <p className="mt-7 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
          Projects are being added. Check back shortly, or tell us what you are
          looking to build.
        </p>
      </Reveal>
    </section>
  );
}

function Cta() {
  return (
    <section
      className="border-t border-line py-14 md:py-20"
      style={{ paddingInline: "var(--gutter)" }}
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 className="t-display max-w-[18ch] text-[clamp(1.75rem,4.5vw,3rem)] text-ink">
            Got a build in mind?
          </h2>
          <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-3">
            Tell us what is actually going wrong. We will tell you what we would
            do about it, and roughly what it costs, before you commit to
            anything.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            href="/contact"
            data-cursor="Talk"
            className="t-mono inline-flex items-center justify-center gap-3 bg-flame px-8 py-4 text-paper transition-colors duration-400 hover:bg-flame-2"
          >
            Start a project →
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="t-mono text-center text-ink-3 link-underline"
          >
            or WhatsApp {SITE.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Card({ c, priority = false }: { c: CaseStudy; priority?: boolean }) {
  const to = destination(c);
  const body = (
    <>
      <ProjectImage
        src={c.imageUrl}
        seed={c.seed}
        ratio="aspect-[16/10]"
        label={c.client}
        framed
        priority={priority}
        className="transition-opacity duration-500 group-hover:opacity-90"
      />
      <div className="t-mono mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-mist">
        <span className="text-flame">{c.type}</span>
        {c.platform && <span>{c.platform}</span>}
        {c.confidential && <span>Under NDA</span>}
      </div>
      <h2 className="t-display mt-3 text-[1.375rem] text-ink md:text-[1.625rem]">{c.client}</h2>
      <p className="mt-2.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-ink-3">{c.summary}</p>
      {c.metrics.length > 0 && (
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {c.metrics.slice(0, 2).map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="t-display text-[1.25rem] text-ink">{m.value}</dd>
              <p className="t-mono mt-1 max-w-[10rem] text-[0.5625rem] text-ink-3">{m.label}</p>
            </div>
          ))}
        </dl>
      )}
      <span className="t-mono mt-auto pt-6 text-ink-2 group-hover:text-flame">{to.label}</span>
    </>
  );

  const className =
    "group flex flex-col bg-paper p-6 transition-colors duration-400 hover:bg-paper-2 md:p-7";

  return to.external ? (
    <a
      href={to.href}
      target="_blank"
      rel="noopener noreferrer"
      data-case
      data-cursor="Visit"
      className={className}
    >
      {body}
    </a>
  ) : (
    <Link key={c.slug} href={to.href} data-case data-cursor="View" className={className}>
      {body}
    </Link>
  );
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const all = await getCaseStudies();
  if (!all.length) {
    return (
      <>
        <Empty />
        <Cta />
      </>
    );
  }

  // Filtering happens on the server and lives in the URL, so a filtered view
  // is linkable and shareable — ?type=shopify-store rather than client state.
  const { type } = await searchParams;
  const active = type ? typeFromSlug(type) : null;
  const shown = active ? all.filter((c) => c.type === active) : all;

  const counts = PROJECT_TYPES.map((t) => ({
    type: t,
    count: all.filter((c) => c.type === t).length,
  })).filter((t) => t.count > 0);

  const typeCount = counts.length;

  const featured = active ? [] : shown.filter((c) => c.featured).slice(0, 3);
  const featuredSlugs = new Set(featured.map((c) => c.slug));
  const grid = shown.filter((c) => !featuredSlugs.has(c.slug));

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        className="pt-[calc(var(--nav-h)+3rem)] pb-10 md:pb-12"
        style={{ paddingInline: "var(--gutter)" }}
      >
        <Reveal>
          <p className="t-eyebrow">IT projects</p>
          <h1 className="t-display mt-5 max-w-[15ch] text-[clamp(2.5rem,8.5vw,6.5rem)] text-ink">
            Software we built, <span className="grad-flame">and what it changed.</span>
          </h1>
          <p className="mt-7 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
            Websites, stores, web apps and internal systems. Every project below
            is live, and every one links to the real thing — not a mockup.
          </p>
        </Reveal>

        <Reveal stagger="[data-stat]" className="mt-12 grid grid-cols-2 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {[
            { v: String(all.length), l: "shown here, each with its live link" },
            { v: String(typeCount), l: "kinds of build, from stores to ERP" },
            { v: "Many more", l: "built and delivered beyond these" },
          ].map((s) => (
            // Centred rather than left-aligned: the three values differ wildly
            // in width ("35" against "Many more"), so a shared left edge left
            // the row looking lopsided.
            <div key={s.l} data-stat className="text-center">
              <p className="t-display text-[clamp(1.75rem,4.5vw,3rem)] text-ink">{s.v}</p>
              <p className="t-mono mx-auto mt-2 max-w-[12rem] text-ink-3">{s.l}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── Filter ────────────────────────────────────────────── */}
      <section className="pb-10 md:pb-12" style={{ paddingInline: "var(--gutter)" }}>
        <Reveal>
          <nav aria-label="Filter projects by type" className="flex flex-wrap gap-2 border-t border-line pt-6">
            <Link
              href="/it-projects"
              aria-current={active ? undefined : "page"}
              className={`t-mono px-3.5 py-2 transition-colors duration-300 ${
                active ? "text-ink-3 hover:text-ink" : "bg-ink text-paper"
              }`}
            >
              All <span className="opacity-60">{all.length}</span>
            </Link>
            {counts.map(({ type: t, count }) => {
              const on = active === t;
              return (
                <Link
                  key={t}
                  href={`/it-projects?type=${typeSlug(t)}`}
                  aria-current={on ? "page" : undefined}
                  className={`t-mono px-3.5 py-2 transition-colors duration-300 ${
                    on ? "bg-ink text-paper" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {t} <span className="opacity-60">{count}</span>
                </Link>
              );
            })}
          </nav>
        </Reveal>
      </section>

      {/* ── Featured ──────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="pb-10 md:pb-12" style={{ paddingInline: "var(--gutter)" }}>
          <Reveal stagger="[data-case]" className="grid gap-px bg-line md:grid-cols-3">
            {featured.map((c) => (
              <Card key={c.slug} c={c} priority />
            ))}
          </Reveal>
        </section>
      )}

      {/* ── Grid ──────────────────────────────────────────────── */}
      <section className="pb-14 md:pb-20" style={{ paddingInline: "var(--gutter)" }}>
        {grid.length === 0 ? (
          <p className="border-t border-line pt-8 text-[0.9375rem] text-ink-3">
            Nothing in this category yet.{" "}
            <Link href="/it-projects" className="link-underline text-ink-2">
              See all projects
            </Link>
            .
          </p>
        ) : (
          <Reveal stagger="[data-case]" className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((c, i) => (
              // The first row is above the fold on most screens; everything
              // below it loads lazily.
              <Card key={c.slug} c={c} priority={featured.length === 0 && i < 3} />
            ))}
            {/* Keeps the hairline grid rectangular on a ragged last row. */}
            {Array.from({ length: (3 - (grid.length % 3)) % 3 }).map((_, i) => (
              <div key={`pad-${i}`} aria-hidden className="hidden bg-paper lg:block" />
            ))}
          </Reveal>
        )}
      </section>

      <Cta />
    </>
  );
}
