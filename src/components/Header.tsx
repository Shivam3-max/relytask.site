"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import CurrencySwitch from "./CurrencySwitch";
import { PILLARS, GROWTH_SYSTEM } from "@/lib/services";
import { SITE } from "@/lib/site";

const NAV = [
  { label: "Services", href: "/services" },
  { label: "IT Projects", href: "/it-projects" },
  { label: "Results", href: "/results" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const hideMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          mega ? "bg-paper" : scrolled ? "bg-paper/85 backdrop-blur-md" : "bg-transparent"
        }`}
        style={{ height: "var(--nav-h)" }}
        onMouseLeave={hideMega}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMega(false);
        }}
      >
        <div
          className="mx-auto flex h-full items-center justify-between"
          style={{ paddingInline: "var(--gutter)" }}
        >
          <Link href="/" aria-label="RelyTask home" className="relative z-10">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
            {NAV.map((item) =>
              item.href === "/services" ? (
                <div key={item.href} onMouseEnter={showMega} onFocus={showMega} className="flex h-[var(--nav-h)] items-center">
                  <Link
                    href={item.href}
                    aria-expanded={mega}
                    aria-haspopup="true"
                    onClick={() => setMega(false)}
                    className={`t-mono inline-flex items-center gap-1 link-underline ${mega ? "text-ink" : "text-ink-2"}`}
                  >
                    {item.label}
                    <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} strokeWidth={2.2} />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={hideMega}
                  className="t-mono text-ink-2 link-underline"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <CurrencySwitch className="hidden md:inline-flex" />
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.8125rem] font-medium text-paper transition-colors duration-300 hover:bg-flame sm:inline-flex"
            >
              Start a project
              <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            >
              <span
                className="block h-[1.5px] w-5 bg-ink transition-transform duration-300"
                style={{ transform: open ? "translateY(3.25px) rotate(45deg)" : "none" }}
              />
              <span
                className="block h-[1.5px] w-5 bg-ink transition-transform duration-300"
                style={{ transform: open ? "translateY(-3.25px) rotate(-45deg)" : "none" }}
              />
            </button>
          </div>
        </div>

        {/* ── Services mega menu (desktop). Always in the DOM so every service page is linked from every page. */}
        <div
          onMouseEnter={showMega}
          className={`absolute inset-x-0 top-full hidden transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-soft)] lg:block ${
            mega ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
        >
          <div className="border-y border-line bg-paper shadow-[0_40px_70px_-44px_rgba(20,24,43,0.45)]">
            <div
              className="grid grid-cols-[repeat(3,minmax(0,1fr))_16rem] gap-8 py-8 xl:gap-10"
              style={{ paddingInline: "var(--gutter)" }}
            >
              {PILLARS.map((p) => (
                <div key={p.id}>
                  <Link href={p.href} onClick={() => setMega(false)} className="group flex items-baseline gap-2">
                    <span className="t-mono !text-[0.625rem] text-flame">{p.index}</span>
                    <span className="t-display text-[1.15rem] text-ink transition-colors group-hover:text-flame">{p.name}</span>
                  </Link>
                  <p className="mt-1 text-[0.8125rem] text-ink-3">{p.headline}</p>
                  <ul className="mt-4 flex flex-col">
                    {p.services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`${p.href}/${s.slug}`}
                          onClick={() => setMega(false)}
                          className="group -mx-2.5 flex items-baseline gap-3 rounded-lg px-2.5 py-[0.4rem] transition-colors hover:bg-paper-2"
                        >
                          <span className="text-[0.875rem] font-medium whitespace-nowrap text-ink-2 group-hover:text-ink">{s.name}</span>
                          <span className="hidden truncate text-[0.75rem] text-mist xl:block">{s.short}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <aside className="flex flex-col rounded-2xl bg-ink p-6 text-paper">
                <span className="t-mono !text-[0.625rem] text-flame-2">{GROWTH_SYSTEM.index} · All three pillars</span>
                <Link href={GROWTH_SYSTEM.href} onClick={() => setMega(false)} className="t-display mt-2 text-[1.35rem] hover:text-flame-2">
                  {GROWTH_SYSTEM.name}
                </Link>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-paper/70">{GROWTH_SYSTEM.blurb}</p>
                <div className="mt-auto flex flex-col gap-2 pt-6">
                  <Link
                    href="/services"
                    onClick={() => setMega(false)}
                    className="inline-flex items-center justify-between rounded-full bg-paper/10 px-4 py-2.5 text-[0.8125rem] font-medium hover:bg-paper/20"
                  >
                    All services <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMega(false)}
                    className="inline-flex items-center justify-between rounded-full bg-flame px-4 py-2.5 text-[0.8125rem] font-medium hover:bg-flame-2"
                  >
                    Start a project <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-paper transition-[opacity,visibility] duration-400 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ paddingTop: "var(--nav-h)" }}
      >
        <div
          className="h-full overflow-y-auto pb-16"
          style={{ paddingInline: "var(--gutter)" }}
        >
          <nav className="flex flex-col border-t border-line">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="t-display border-b border-line py-5 text-[2.25rem] text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="t-eyebrow mt-9">Services</p>
          <div className="mt-3 flex flex-col border-t border-line">
            {PILLARS.map((p) => (
              <details key={p.id} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-2">
                    <span className="t-mono !text-[0.625rem] text-flame">{p.index}</span>
                    <span className="text-[1.125rem] font-medium text-ink">{p.name}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-ink-3 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="flex flex-col gap-0.5 pb-4">
                  <li>
                    <Link href={p.href} onClick={() => setOpen(false)} className="block py-1.5 text-[0.9375rem] font-medium text-flame">
                      All {p.name.toLowerCase()} →
                    </Link>
                  </li>
                  {p.services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`${p.href}/${s.slug}`} onClick={() => setOpen(false)} className="block py-1.5 text-[0.9375rem] text-ink-2">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link
              href={GROWTH_SYSTEM.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-2 border-b border-line py-4"
            >
              <span className="t-mono !text-[0.625rem] text-flame">{GROWTH_SYSTEM.index}</span>
              <span className="text-[1.125rem] font-medium text-ink">{GROWTH_SYSTEM.name}</span>
            </Link>
          </div>

          <div className="mt-9">
            <p className="t-eyebrow">Show prices in</p>
            <CurrencySwitch className="mt-3" />
          </div>

          <div className="mt-10 flex flex-col gap-1.5 text-[0.9375rem] text-ink-3">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
          </div>
        </div>
      </div>
    </>
  );
}
