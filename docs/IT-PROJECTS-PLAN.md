# IT Projects section — rebuild plan

| | |
|---|---|
| **Goal** | Show **every** project we have built — client work, our own products and the Shopify stores — each with its homepage screenshot, a working link, a plain category, and full details on its own page. |
| **Today** | 10 projects, no categories, no filter, every entry forced into a case-study shape. |
| **Target** | 34 projects, all with detail pages. DuoDevs is a separate organisation and is excluded. |
| **Repo** | `relytask.site` (the marketing site), not `Sop-RelyTask`. |
| **Status** | 📋 Plan — §7 needs your answers. |
| **Updated** | 2026-12-20 |

---

## 1. Scope — everything goes in

**No invented totals.** The page states "Many more built and delivered" in words
rather than a figure, so nothing on it needs defending. Every number shown —
projects listed, kinds of build, per-type counts — is counted from the data.


Per your decision: client work **and** our own products **and** the Shopify stores. No
directory-only entries — **every project gets a full detail page**, and its card image is a
screenshot of its homepage.

## 2. The list — 34 projects

All links checked 2026-12-20 unless marked.

### E-commerce & stores — 8
| Project | Link | Platform |
|---|---|---|
| Oaklen Furniture | oaklenfurniture.in | Next.js |
| Helbrede Healthcare (bulk pharma ordering) | helbrede.vercel.app | Next.js |
| Velvet | velvet.vercel.app | Next.js |
| Nova Color | nova.vercel.app | Next.js + Shopify theme |
| Fabrizo | fabrizo-app.vercel.app | Next.js + Shopify theme |
| BRN Lifesciences | sxeaz2-be.myshopify.com ⚠ password | Shopify |
| Femzou | ⚠ URL unknown | Shopify |
| Helbrede Nutraherbs | ⚠ URL unknown | Shopify |

### Web apps & platforms — 4
| Project | Link |
|---|---|
| Himbridge — global trade portal | himbridge.com |
| oneERP | one-erp.vercel.app |
| TrendMeHai — discovery platform | trendmaihai.vercel.app |
| Gaur Gram — community platform | gaurgram.vercel.app |

### Our products — 2
| Project | Link |
|---|---|
| RelyTask Editing OS | editing-os.relytask.com |
| RELY360 | rely360.in |

### Websites — 22
| Project | Link |
|---|---|
| Candron Energy | candron.com |
| AdWheeler | adwheeler.in |
| MGM Packaging | mgmpackaging.in |
| Mondato — real estate | mondato.in |
| Travel Bellz | travelbellz.com |
| Disha Clarity | dishaclarity.com |
| Paarth | joinpaarth.com |
| Vitreon Scientific Glassworks | vitreon.vercel.app |
| Nama Pharma | nama-pharma.vercel.app |
| Ayubalance | ayubalance.vercel.app |
| WISE369 | wise369.vercel.app |
| ISKCON Chandigarh | iskcon-chd.vercel.app |
| Happiness Centre, Zirakpur | hapiness-centre.vercel.app |
| VKK Products — packaging | vkk-products.vercel.app |
| Pooja Punchhi — life coach | pooja-punchhi.vercel.app |
| Drapes & Fitouts | drapesandfitouts.vercel.app |
| Sigma Crossroads — showrooms | sigma-crossroads.vercel.app |
| The Kasauli Collection | olive-greens.vercel.app |
| FinWise — tax advisor | finwise.vercel.app |
| FinPilot | finpilot.vercel.app |
| Zen | zen.vercel.app |
| Engine Room | engine-room.vercel.app |

### Held back — not in the 40
- **Book A Plot** — on the site today, but `bookaplot.vercel.app` now serves *Mondato*. Needs its real link.
- **RelyOS, Amit Electricals** — both return HTTP 500. Fix, or leave off.
- **Ozmo** (shows "Create Next App"), **Vera** (blank), **b2bstore-app-server** (an API).
- **Gaur Gram (`gaur-gram` project), Zeng, Eazy Plots, GT Building Solutions, Rexun** — no public link, only login-protected build URLs.

## 3. The Shopify problem

Every Shopify store we have is **password-protected** — `sxeaz2-be.myshopify.com` ("BRN
Lifesciences") and the others return an "opening soon" wall. That blocks both halves of
what you asked for: we cannot screenshot a homepage behind a password, and a visitor
clicking the link would hit the wall, not the store.

Three ways out, per store:
1. **It has a live custom domain** (e.g. `brnlifesciences.com`) — give me the domain and both problems disappear.
2. **Remove the store password** in Shopify → Online Store → Preferences, if the store has launched.
3. **Supply the storefront password** — I can screenshot behind it, but the public link still would not work, so the card would show the work without a clickable link.

Re-authorizing the Shopify connector (`/mcp`) would also let me read the real domains
straight from your store list.

## 4. Homepage screenshots

Every card and detail page leads with a screenshot of the project's own homepage.

- **Capture:** a Playwright script, 1440×900, full-page, waiting for fonts and images to settle, saved as WebP. `Sop-RelyTask` already has Playwright installed, so nothing new to install — the script runs from there and writes into this repo.
- **Stored at** `public/projects/<slug>.webp`, with `imageUrl` set to `/projects/<slug>.webp`. Committed to the repo, so no upload step and no Blob dependency. (`src/lib/storage.ts` uses Vercel Blob only when `BLOB_READ_WRITE_TOKEN` is set; admin uploads keep working as they do.)
- **Re-runnable** — rerun the script to refresh a stale screenshot.
- **Cannot be captured:** the password-protected Shopify stores (§3).

## 5. Full details on every project

The `CaseStudy` table already has most of what "detailed details" needs. Every project is
filled in, not just the current 10:

| Shown | Field | Where it comes from |
|---|---|---|
| Headline + client | `title`, `client` | Live site, you |
| What it is | `summary` | Site meta description, reviewed |
| Type chip | `type` *(new)* | §2 |
| Built on | `platform` *(new)*, `stack` | The repo's `package.json` |
| What they needed | `challenge` | You, or drafted and reviewed |
| What we built | `approach[]` | Site sections + repo features |
| Services | `services[]` | You |
| Results | `metrics[]` | Only where real numbers exist |
| Year / timeline | `year`, `timeline` | Repo and deploy history |
| Live link | `liveUrl` | §2 |
| Screenshot | `imageUrl` | §4 |
| Quote | `quoteText/Name/Role` | Optional |

**Drafting 40 of these by hand is the real cost.** Proposal: auto-draft `summary`,
`approach` and `stack` for each project from its live homepage (title, meta description,
section headings) plus its repo's dependencies, then you review and correct. Nothing is
published without your pass — a wrong claim about a client's project is worse than a
thin one.

**Metrics stay honest:** only projects with real numbers get them. The detail page already
hides empty sections.

## 6. The build

**6.1 Database** — additive, in the auto-migration style already in `src/lib/db.ts`
(`ALTER TABLE` in a try/catch ignoring `ER_DUP_FIELDNAME`):
`type VARCHAR(40)` default `Website`, `platform VARCHAR(60) NULL`.

**6.2 Listing page** (`src/app/it-projects/page.tsx`):
- Filter chips with counts, derived from the data — driven by the URL (`?type=e-commerce`) so a filtered view is linkable and still server-rendered.
- One uniform grid, 3 across on desktop, each card led by its homepage screenshot.
- Featured projects (flag exists) become a short strip, replacing the oversized lead card.
- Keep `force-dynamic` so a new project appears without a rebuild.

**6.3 Detail page** — every project has one now, so `generateStaticParams` covers all of
them. Sections render only when they have content, so a lighter project still looks
finished rather than full of gaps.

**6.4 Admin** — add `type` and `platform` selects to `CaseStudyForm.tsx`.

**6.5 Seeding** — a reviewable `scripts/seed-projects.mjs` holding the drafted content for
all 34. **Writes go to the production database**, since that is what the live site reads:
back up the `CaseStudy` table first, insert only, never touch an existing row.

## 7. Decisions needed

1. **Shopify** — per store, pick an option from §3. Without one, those three cannot be shown properly.
2. **Nova and Fabrizo** appear twice: a Shopify theme repo *and* a live Vercel site. Which is the real storefront?
3. **Book A Plot** — what is its real link?
4. **RelyOS and Amit Electricals** are returning 500. Fix them, or leave them off?
5. **Client permission** — anything here not cleared to show publicly? The `confidential` flag can show the work without naming the client.
6. **Draft content** — happy for me to auto-draft each project's description from its live site and repo for your review, or will you write them?

## 8. Effort

| Step | Work | Est. |
|---|---|---|
| 1 | Database columns + admin fields | 2h |
| 2 | Listing page rebuild with filters | 4h |
| 3 | Detail page: handle every project, hide empty sections | 2h |
| 4 | Screenshot script + capture 40 sites | 2h |
| 5 | Auto-draft details for 34 projects | 3h |
| 6 | **Your review pass over the 34 drafts** | you |
| 7 | Seed, verify every link, deploy | 3h |

About **two days of build**, plus your review — which is the gate on publishing anything.
