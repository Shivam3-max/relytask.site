/**
 * Client results.
 *
 * Rules this file is written to, deliberately:
 *   - No invented numbers. Every figure traces to the client's own analytics,
 *     and the screenshots are the owner's own Shopify admin, unedited apart
 *     from the store name and avatar, which are blurred.
 *   - Figures stay in the currency they were earned in. Dollar amounts are
 *     approximate conversions, labelled as such, never a relabelled symbol.
 *   - Where a figure covers a part-period, the page says so next to the
 *     figure, not in a footnote.
 *   - Annual run rate (ARR) is always the latest real month (or its daily
 *     pace, for a part-month) times twelve, and the page states that basis
 *     beside it. It is a pace, not a year already booked.
 */

export type Shot = {
  src: string;
  /** Period the screenshot covers, e.g. "September 2026". */
  label: string;
  /** Optional short qualifier shown beside the label, e.g. "launch month". */
  note?: string;
};

export type Result = {
  slug: string;
  /** The headline multiple, e.g. "42×". */
  value: string;
  /** What the multiple is of. */
  unit: string;
  /** A before/after pair in the currency it was earned in. */
  from?: string;
  to?: string;
  /** Approximate US-dollar reading of from/to, for readers outside India/UAE. */
  usd?: string;
  /** Annual run rate: latest month × 12, with its basis spelled out. */
  arr?: { value: string; usd: string; basis: string };
  /** How long the change took, shown as a chip. */
  timeline?: string;
  /** Three short figures shown as tiles under the headline. */
  stats?: { value: string; label: string }[];
  /** Sector tags shown above the figure. */
  tags?: string[];
  client: string;
  headline: string;
  body: string;
  proof: string[];
  /** Stated beside the headline figure wherever the figure is not a full period. */
  caveat?: string;
  /** Rendered as a full case study with screenshots; others fall to the summary grid. */
  featured?: boolean;
  before?: Shot;
  after?: Shot;
  href?: string;
};

export const RESULTS: Result[] = [
  {
    slug: "factory-b2b-distribution",
    value: "42×",
    unit: "monthly sales, in three months",
    from: "₹42.6K",
    to: "₹17.98L",
    usd: "≈ US$500 → US$20,000 a month",
    arr: { value: "₹2.16 Cr", usd: "≈ US$245K a year", basis: "November's ₹17.98L × 12" },
    timeline: "3 months",
    tags: ["B2B", "Manufacturing", "Pan-India"],
    client: "A manufacturer's B2B trade store",
    featured: true,
    headline: "From middlemen to its own pan-India retailer network.",
    stats: [
      { value: "8.5K → 20.4K", label: "Monthly visits" },
      { value: "+338%", label: "November vs October" },
      { value: "Pan-India", label: "Retailers ordering direct" },
    ],
    body:
      "A manufacturer reached retailers only through layers of distributors. We set up a complete online distribution network around its own trade store: the full factory range online, retailers across the country ordering direct, and the campaigns that keep new ones signing up. September was the launch month. By November, monthly sales were forty-two times higher.",
    proof: [
      "Retailers across India ordering straight from the factory, with no distributor in between",
      "Sessions grew from 8,476 in September to 20,411 in November",
      "November alone was up 338% on October",
    ],
    before: { src: "/results/b2b-sep.webp", label: "September 2026", note: "Launch month" },
    after: { src: "/results/b2b-nov.webp", label: "November 2026" },
  },
  {
    slug: "dubai-streetwear",
    value: "258×",
    unit: "monthly sales, in four months",
    from: "AED 45",
    to: "AED 11.6K",
    usd: "≈ US$12 → US$3,150",
    arr: { value: "AED 235K", usd: "≈ US$64K a year", basis: "December's daily pace (AED 11.6K in 18 days) × 365" },
    timeline: "4 months",
    tags: ["D2C", "Fashion", "Dubai"],
    caveat: "December = 1–18 Dec only",
    client: "A Dubai streetwear store",
    featured: true,
    headline: "From almost no sales to daily orders.",
    stats: [
      { value: "733 → 12.4K", label: "Monthly visits" },
      { value: "+115%", label: "December vs November" },
      { value: "22", label: "Orders to ship, mid-month" },
    ],
    body:
      "A new streetwear label with licensed anime and Marvel ranges, printed in Dubai. The storefront was putting people off before they reached a product. We rebuilt it around the collections people actually came for, browsable by franchise, then ran the creative and ads that brought them in. August, its first month, sold almost nothing. By December it was taking orders every day.",
    proof: [
      "August: AED 45 in sales across 2 orders, from 733 sessions",
      "1–18 December: AED 11.6K in sales from 12,416 sessions — 17× the traffic",
      "Up 115% on the same days of November, with 22 orders waiting to ship",
    ],
    before: { src: "/results/fabrizo-aug.webp", label: "August 2026", note: "First month" },
    after: { src: "/results/fabrizo-dec.webp", label: "1–18 Dec 2026", note: "Month to date" },
  },
  {
    slug: "shootkaro",
    value: "12 hrs",
    unit: "from shoot to edited delivery",
    client: "ShootKaro",
    headline: "Edited photography back the same day, not the same week",
    body:
      "Booking, shoot and delivery run as one pipeline rather than three disconnected steps, so edited work reaches the client inside twelve hours of the camera being put down.",
    proof: ["Booking through to delivery handled in one flow"],
    href: "/it-projects/shootkaro",
  },
];
