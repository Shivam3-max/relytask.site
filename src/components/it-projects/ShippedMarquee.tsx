import { createElement } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Box, Building2, CalendarDays, Camera, Code2, Compass, FileText, Filter,
  Heart, LayoutDashboard, LayoutGrid, MoreHorizontal, Package, PenTool,
  ReceiptText, Scale, ShieldCheck, Shirt, ShoppingCart, Sparkles, Store,
  Tags, UserPlus, Users, Wrench,
} from "lucide-react";

/**
 * Longest patterns first: "booking platform" must not be caught by the
 * generic "platform" rule before its own.
 */
const ICONS: Array<[RegExp, LucideIcon]> = [
  [/shopify|theme/i, Store],
  [/web design|design/i, PenTool],
  [/copywrit|content|storytell|technical/i, FileText],
  [/donation/i, Heart],
  [/lead/i, Filter],
  [/manufacturer|catalogue site|site$/i, Building2],
  [/marketplace|vendor|b2b/i, Store],
  [/merchandis|apparel/i, Shirt],
  [/3d|visualis/i, Box],
  [/advisor|onboarding/i, UserPlus],
  [/booking|calendar|schedul/i, CalendarDays],
  [/architecture|category|collection/i, LayoutGrid],
  [/pricing|bundle|quote/i, ReceiptText],
  [/dashboard|multi-role|account/i, LayoutDashboard],
  [/comparison|engine/i, Scale],
  [/community|social/i, Users],
  [/discovery|feed/i, Compass],
  [/photograph/i, Camera],
  [/product/i, Package],
  [/commerce|cart|checkout|storefront/i, ShoppingCart],
  [/trust|compliance/i, ShieldCheck],
  [/tooling|integration|migration/i, Wrench],
  [/development|build|platform|app/i, Code2],
  [/tag|label/i, Tags],
];

function iconFor(label: string): LucideIcon {
  return ICONS.find(([re]) => re.test(label))?.[1] ?? Sparkles;
}

function Chip({ label, hidden }: { label: string; hidden?: boolean }) {
  return (
    <span
      aria-hidden={hidden || undefined}
      className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-ink-2"
    >
      {/* createElement, not <Icon />: binding the looked-up component to a
          capitalised local reads as declaring a component inside render, which
          the lint rule rejects. Every icon here is a fixed module-level import,
          so there is no identity churn to worry about either way. */}
      {createElement(iconFor(label), {
        className: "h-4 w-4 shrink-0 text-flame",
        strokeWidth: 1.75,
        "aria-hidden": true,
      })}
      {label}
    </span>
  );
}

/**
 * Three strips of capabilities, the middle one travelling against the other
 * two. Each strip holds its chips twice over; the CSS walks a track exactly
 * half its own width, so copy two arrives where copy one started.
 *
 * The duplicate chips are hidden from assistive tech — a screen reader should
 * hear the list once, not twice.
 */
export default function ShippedMarquee({ items }: { items: string[] }) {
  if (!items.length) return null;

  const rows: string[][] = [[], [], []];
  items.forEach((item, i) => rows[i % 3].push(item));

  return (
    <div className="mt-5 space-y-2.5">
      {rows.map((row, i) =>
        row.length ? (
          <div key={i} className="marquee">
            <div
              className="marquee-track"
              data-dir={i === 1 ? "right" : "left"}
              // Slightly different speeds, so the three strips never lock into
              // a pattern and start looking like one block.
              style={{ "--marquee-duration": `${58 + i * 11}s` } as React.CSSProperties}
            >
              {row.map((label) => <Chip key={label} label={label} />)}
              {row.map((label) => <Chip key={`dup-${label}`} label={label} hidden />)}
            </div>
          </div>
        ) : null,
      )}

      {/* Kept out of the strips on purpose: this is the claim the section is
          making, so it should not drift off the edge. */}
      <div className="pt-1.5 text-center">
        <span className="inline-flex items-center gap-2 rounded-xl border border-flame/25 bg-flame-soft px-3.5 py-2 text-[0.8125rem] font-medium text-flame">
          <MoreHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden />
          And many more
        </span>
      </div>
    </div>
  );
}
