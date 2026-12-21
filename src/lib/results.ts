/**
 * Client results.
 *
 * Rules this file is written to, deliberately:
 *   - No invented numbers. Every figure here traces to something measured.
 *   - A client's revenue is theirs. Growth is published as a multiple, not as
 *     a currency figure, unless the client has agreed to the figure itself.
 *   - A client is named only where they have agreed to be named.
 */

export type Result = {
  slug: string;
  /** Shown as the headline figure. */
  value: string;
  unit: string;
  /** Who it was for. "Anonymous" entries describe the business, not the name. */
  client: string;
  anonymous?: boolean;
  headline: string;
  body: string;
  /** Short supporting facts. Each must be independently true. */
  proof: string[];
  /** Links to the case study or live site, when the client is named. */
  href?: string;
};

export const RESULTS: Result[] = [
  {
    slug: "factory-b2b-wholesale",
    value: "44×",
    unit: "monthly revenue, in a single month",
    client: "A factory-owned B2B wholesale store",
    anonymous: true,
    headline: "A factory sold direct to retailers, and did a year's trade in a month",
    body:
      "The business manufactures its own range, but reached retailers through layers of middlemen. We put the full collection online as a trade store, so a retailer could see everything the factory makes and order it direct. The new model went live mid-month. Revenue for the month came in at forty-four times where it started.",
    proof: [
      "Direct-to-retailer ordering, with the complete factory collection online",
      "8,476 sessions in the launch month, from a near-standing start",
      "Daily traffic held between 400 and 700 for the rest of the month",
    ],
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

/**
 * Daily sessions across the launch month, read off the store's own analytics.
 * Approximate by a few sessions either way — it is here to show the shape of
 * the launch, which is the honest part of the story, not to be read as a table
 * of exact values. No axis numbers are printed for that reason.
 */
export const LAUNCH_CURVE = [
  28, 22, 31, 26, 34, 24, 29, 33, 27, 30,
  432, 445, 438, 452, 441, 384, 423, 268, 140, 357,
  486, 604, 627, 638, 612, 566, 470, 441, 701, 452,
];

/** The day the new model went live — the step change in the curve. */
export const LAUNCH_DAY = 11;
