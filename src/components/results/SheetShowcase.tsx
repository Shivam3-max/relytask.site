"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { SHEETS } from "@/lib/sheets";

/**
 * Client sheets as a switcher: pick a system on the left, see it large on the
 * right. One screenshot is shown at a time, so it stays big enough to read;
 * the others sit stacked behind it (lazy, so nothing loads until the section
 * is near) and cross-fade in, with no layout shift between them.
 */
export default function SheetShowcase() {
  const [active, setActive] = useState(0);
  const sheet = SHEETS[active];

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-8">
      {/* ── Picker ── */}
      <div role="tablist" aria-label="Client sheets" className="scrollbar-none -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {SHEETS.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`w-[15rem] shrink-0 rounded-2xl border p-4 text-left transition-all duration-300 lg:w-auto ${
                on
                  ? "border-ink bg-ink text-paper shadow-[0_18px_40px_-24px_rgba(20,24,43,0.8)]"
                  : "border-line bg-paper text-ink hover:border-ink/30"
              }`}
            >
              <span className={`t-mono block !text-[0.625rem] ${on ? "text-flame-2" : "text-flame"}`}>{s.client}</span>
              <span className="mt-1.5 block text-[0.9375rem] leading-snug font-bold tracking-tight">{s.kind}</span>
              <span className="mt-3 flex flex-wrap gap-1.5">
                {s.facts.map((f) => (
                  <span
                    key={f}
                    className={`rounded-full px-2.5 py-0.5 text-[0.6875rem] font-medium ${
                      on ? "bg-white/10 text-paper/90" : "bg-paper-2 text-ink-2"
                    }`}
                  >
                    {f}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Screen ── */}
      <figure className="min-w-0">
        <div className="rounded-[1.25rem] border border-line bg-paper p-2 shadow-[0_40px_80px_-40px_rgba(20,24,43,0.45)] sm:p-3">
          <a
            href={sheet.src}
            target="_blank"
            rel="noopener"
            aria-label={`Open the ${sheet.client} sheet full size`}
            className="group relative block overflow-hidden rounded-xl bg-paper-2"
            style={{ aspectRatio: "1600 / 885" }}
          >
            {SHEETS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.slug}
                src={s.src}
                alt={`${s.client}: ${s.kind}, Google Sheets`}
                width={s.width}
                height={s.height}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-[0.75rem] font-medium text-paper opacity-90 transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
              Full size
            </span>
          </a>
        </div>
        <figcaption className="mt-3 text-[0.75rem] text-ink-3">
          Real client sheets · people&rsquo;s names and account photos blurred
        </figcaption>
      </figure>
    </div>
  );
}
