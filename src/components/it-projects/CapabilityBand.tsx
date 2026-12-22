import { createElement } from "react";
import {
  Globe,
  Layers,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Store,
  type LucideIcon,
} from "lucide-react";

/**
 * What we build / Built with, centred, with a mark against every item.
 *
 * Both lists are derived from the case studies rather than typed here, so a
 * new project type or platform appears on its own. That is also why both
 * lookups fall back instead of throwing: an unrecognised value still gets a
 * chip, just with a generic mark.
 */

const TYPE_ICONS: Array<[RegExp, LucideIcon]> = [
  [/shopify/i, Store],
  [/commerce|cart|store/i, ShoppingCart],
  [/web app|app|dashboard|portal/i, LayoutDashboard],
  [/our product|product/i, Package],
  [/website|site/i, Globe],
];

const typeIcon = (label: string) =>
  TYPE_ICONS.find(([re]) => re.test(label))?.[1] ?? Layers;

/** Marks that exist in public/stack, keyed by the platform string in the data. */
const PLATFORM_MARKS: Record<string, string> = {
  "next.js": "nextjs",
  nextjs: "nextjs",
  react: "react",
  shopify: "shopify",
  razorpay: "razorpay",
  woocommerce: "woocommerce",
  wordpress: "wordpress",
  laravel: "laravel",
  "node.js": "node",
  php: "php",
  python: "python",
  flutter: "flutter",
  mysql: "mysql",
  postgresql: "postgresql",
  mongodb: "mongodb",
  redis: "redis",
};

const CHIP =
  "inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 text-[0.875rem] font-medium text-ink-2";

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="text-center">
      <p className="t-mono text-ink-3">{label}</p>
      <span className="mx-auto mt-2 block h-[3px] w-11 rounded-full bg-flame" />
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-2.5">{children}</ul>
    </div>
  );
}

export default function CapabilityBand({
  types,
  platforms,
}: {
  types: string[];
  platforms: string[];
}) {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      <Group label="What we build">
        {types.map((t) => (
          <li key={t} className={CHIP}>
            {/* createElement, not <Icon />: binding a looked-up component to a
                capitalised local reads as declaring a component inside render. */}
            {createElement(typeIcon(t), {
              className: "h-4 w-4 text-flame",
              strokeWidth: 2,
              "aria-hidden": true,
            })}
            {t}
          </li>
        ))}
      </Group>

      <Group label="Built with">
        {platforms.map((p) => {
          const mark = PLATFORM_MARKS[p.toLowerCase()];
          return (
            <li key={p} className={CHIP}>
              {mark ? (
                // Plain img: these are committed brand marks at a fixed size,
                // so the image optimiser would only add a round trip.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/stack/${mark}.svg`}
                  alt=""
                  width={18}
                  height={18}
                  loading="lazy"
                  className="h-[1.125rem] w-[1.125rem]"
                />
              ) : (
                <Layers className="h-4 w-4 text-flame" strokeWidth={2} aria-hidden />
              )}
              {p}
            </li>
          );
        })}
      </Group>
    </div>
  );
}
