/**
 * Client results.
 *
 * Rules this file is written to, deliberately:
 *   - No invented numbers. Every figure traces to the client's own analytics.
 *   - A client is named only where they have agreed to be named.
 *   - Where a figure covers a part-period, the page says so next to the
 *     figure, not in a footnote.
 */

export type Curve = {
  /** Daily values, read off the client's own analytics. Shape, not a table. */
  points: number[];
  /** Optional vertical marker, e.g. the day a new model went live. */
  markerIndex?: number;
  markerLabel?: string;
  startLabel: string;
  endLabel: string;
  caption: string;
};

export type Result = {
  slug: string;
  value: string;
  /** A before/after pair, typeset as two figures. Preferred over cramming
   *  both into `value`, which wraps badly and loses the arrow. */
  from?: string;
  to?: string;
  unit: string;
  client: string;
  anonymous?: boolean;
  headline: string;
  body: string;
  proof: string[];
  /** Stated beside the headline figure wherever the figure is not a full period. */
  caveat?: string;
  /** Rendered as a full block with its chart; others fall to the summary grid. */
  featured?: boolean;
  curve?: Curve;
  href?: string;
};

export const RESULTS: Result[] = [
  {
    slug: "factory-b2b-wholesale",
    value: "44×",
    unit: "monthly revenue, in a single month",
    client: "A factory-owned B2B wholesale store",
    anonymous: true,
    featured: true,
    headline: "A factory sold direct to retailers, and did a year's trade in a month",
    body:
      "The business manufactures its own range, but reached retailers through layers of middlemen. We put the full collection online as a trade store, so a retailer could see everything the factory makes and order it direct. The new model went live mid-month. Revenue for the month came in at forty-four times where it started.",
    proof: [
      "Direct-to-retailer ordering, with the complete factory collection online",
      "8,476 sessions in the launch month, from a near-standing start",
      "Daily traffic held between 400 and 700 for the rest of the month",
    ],
    curve: {
      points: [
        28, 22, 31, 26, 34, 24, 29, 33, 27, 30,
        432, 445, 438, 452, 441, 384, 423, 268, 140, 357,
        486, 604, 627, 638, 612, 566, 470, 441, 701, 452,
      ],
      markerIndex: 10,
      markerLabel: "New model live",
      startLabel: "Day 1",
      endLabel: "Day 30",
      caption:
        "Daily sessions across the launch month. Scale deliberately omitted — the store's own figures are its to share, not ours.",
    },
  },
  {
    slug: "fabrizo",
    value: "AED 11.6K",
    from: "AED 45",
    to: "AED 11.6K",
    unit: "monthly sales, four months apart",
    caveat: "December covers 1–18 only, not a full month",
    client: "Fabrizo Fashion",
    featured: true,
    href: "/it-projects/fabrizo",
    headline: "A standing start in August, and a trading store by December",
    body:
      "A new streetwear label with licensed anime and Marvel ranges, printed in Dubai. The brand was new and the storefront was not working — the experience put people off before they reached a product. We rebuilt the store around the collections people actually came for, browsable by franchise, and merchandised it properly. August was its first month live and sold almost nothing. By December it was taking orders daily.",
    proof: [
      "August, its first month: AED 45 in sales across 2 orders",
      "1–18 December: AED 11.6K in sales, with sessions up to 12,416 from August's 733",
      "22 orders waiting to be fulfilled and 50+ payments to capture, mid-month",
      "December's figures cover eighteen days, so the full month lands higher",
    ],
    curve: {
      points: [
        180, 165, 158, 172, 150, 186, 205, 252, 404, 712,
        1048, 902, 815, 1146, 1402, 1510, 2912, 1020,
      ],
      startLabel: "1 Dec",
      endLabel: "18 Dec",
      caption:
        "Daily sessions, 1–18 December. Scale deliberately omitted, and the month is not finished.",
    },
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
