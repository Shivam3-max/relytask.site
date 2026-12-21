export type Metric = { value: string; label: string };

/**
 * What a project *is* — the filter on /it-projects. Distinct from `category`,
 * which is the service line (Marketing, Outreach, …) used elsewhere on the
 * site, so neither has to be rewritten to serve the other.
 */
export const PROJECT_TYPES = [
  "Website",
  "E-commerce",
  "Shopify Store",
  "Web App",
  "CRM / ERP",
  "Our product",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  category: "Marketing" | "Outreach" | "Technology" | "Growth Systems";
  /** What it is — drives the filter chips. */
  type: ProjectType;
  /** What it is built on, e.g. "Next.js", "Shopify". Shown as a small label. */
  platform?: string;
  industry: string;
  year: string;
  timeline: string;
  liveUrl?: string;
  services: string[];
  stack?: string[];
  summary: string;
  challenge: string;
  approach: { title: string; body: string }[];
  metrics: Metric[];
  testimonial?: { quote: string; name: string; role: string };
  /** Placeholder art seed, used only when no real image has been uploaded. */
  seed: number;
  /** Uploaded cover image — takes priority over the generated placeholder art. */
  imageUrl?: string;
  confidential?: boolean;
  featured?: boolean;
};

/**
 * Intentionally empty — projects are added from the admin panel and stored in
 * the database (see src/lib/db.ts and src/app/admin/work). Kept as a
 * self-contained literal because scripts/seed.mjs reads it straight out of
 * this file, so it must not reference anything defined elsewhere.
 */
export const CASE_STUDIES: CaseStudy[] = [];

export const getCaseStudy = (slug: string) =>
  CASE_STUDIES.find((c) => c.slug === slug);

export const CATEGORIES = [
  "All",
  "Marketing",
  "Outreach",
  "Technology",
  "Growth Systems",
] as const;

/** "e-commerce" ⇄ "E-commerce" — keeps ?type= in the URL readable and stable. */
export const typeSlug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const typeFromSlug = (slug: string): ProjectType | null =>
  PROJECT_TYPES.find((t) => typeSlug(t) === slug) ?? null;

/** A project earns a detail page once it has a story to tell there. */
export const hasCaseStudy = (c: CaseStudy) => Boolean(c.challenge?.trim() && c.approach.length);
