# IT Projects — making it look professional

> **Status 2026-12-20:** steps 1–3 (re-shoot, frame treatment, image delivery) are
> **built**. Steps 4–8 are still open.

The section works. This is what stands between "functional" and "an agency portfolio a
client judges you by".

Written after inspecting the built page and the 31 captured screenshots on 2026-12-20.
Every problem below is one I can point at, not a general principle.

---

## 1. The images are the weakest part

A portfolio is judged on its imagery before a word is read. Ours are raw full-page
browser captures, and it shows.

**Open `public/projects/helbrede-nutraherbs.webp` and you see:**
- a **WhatsApp chat bubble** floating over the lower right — a third-party widget, in our portfolio
- a **promo announcement bar** across the top
- **"WINTER KICK-OFF SALE"**, which dates the image the moment the season turns
- a **carousel caught mid-transition**, with arrows and dots visible
- the whole 2880×1800 desktop page shrunk into a card, where no text is legible

**Done — `scripts/shoot-projects.mjs`:**

| Change | Why |
|---|---|
| Hide overlays before the shot — chat widgets (WhatsApp, Crisp, Tawk, Intercom), cookie bars, newsletter modals, sticky promo bars — by selector and by a generic "fixed element in a corner" sweep | Removes other companies' furniture from our work |
| ✅ Hero region only, clipped to the viewport | At card size a hero reads; a full page is grey mush |
| ✅ Carousels pinned to slide one; video paused | No more half-slid frames |
| ✅ 1600×1000 at 2×, a consistent 16:10 | One aspect ratio across every project |
| Re-shoot on a schedule and before any pitch | Seasonal promos and redesigns go stale — Helbrede Nutraherbs currently shows a "Winter Kick-Off Sale" |

**Done — one frame for all of them.** `ProjectImage` now takes a `framed` prop that wraps
each shot in a minimal browser chrome (three dots and an address rail, drawn in the site's
own hairline colours). Applied on the cards, the detail hero and the homepage strip, so
thirty-odd client designs read as one body of work instead of a scrapbook.

**Left as-is deliberately:** announcement bars that sit in the normal page flow. They are
part of the client's actual design, and stripping them would misrepresent the site. Only
floating overlays — which belong to third-party vendors, not to the work — are removed.

## 2. Image delivery is a performance problem

- `src/components/ProjectImage.tsx` renders a **raw `<img>`**, while the rest of the site
  (`about/page.tsx`, `Logo.tsx`) already uses `next/image`.
- `public/projects/` is **5.1 MB** across 31 files, the largest 320 KB.
- The listing shows all 34 at once, so a first visit can pull **several megabytes** of
  images that are each displayed at roughly a third of their captured size.

**Done, but not with `next/image`.** `next/image` optimises at runtime through native
`sharp`, and this site is served from Hostinger, whose old glibc **already breaks Next's
native SWC bindings** — the build log falls back to WASM. A broken image on every card is
a worse outcome than serving our own files, and `sharp` is not even declared in
`package.json` today; it only happens to be present.

Instead, `scripts/resize-shots.mjs` produces two files per project at capture time —
`<slug>.webp` at 1600w and `<slug>-sm.webp` at 800w — and `ProjectImage` serves them with
`srcset`/`sizes`, `loading="lazy"` below the fold, `fetchPriority="high"` on the first row,
and fixed `width`/`height` to stop layout shift. Same payload win, no runtime dependency,
nothing to break on deploy.

## 3. Sharing a project link looks unfinished

- **No per-project OG image.** Paste a project link into WhatsApp, LinkedIn or Slack and
  it shows no preview card. For an agency that sells web work, that is the worst possible
  first impression — and these links *will* be pasted into chats.
- **No structured data** on `/it-projects` or its detail pages, though
  `contact`, `services/[pillar]/[service]` and `tools/[slug]` already carry JSON-LD.

**Fix:** an `opengraph-image.tsx` for the detail route that composes the project's
screenshot with its name and type, and JSON-LD — `ItemList` on the listing,
`CreativeWork` per project. The sitemap already covers every slug, so this completes it.

## 4. Content gaps that read as carelessness

| Gap | Where | Fix |
|---|---|---|
| **No years** on any project | all 34 | Add; a portfolio without dates looks evasive |
| **Three thin entries** — Paarth, Nama Pharma, Ayubalance have a summary and nothing else | drafts | Render them in a browser for a deeper read, or a line each from you |
| **Summaries vary in length and voice** | several | Edit to one shape: what it is, who it's for, one distinguishing fact |
| **Metrics on only two projects** | RELY360, Happiness Centre | Keep it that way unless numbers are real. Invented metrics are worse than none |
| **One project has no public link** — CANDRON OneERP is sign-in only | detail page | Show it without a link, or with a supplied screenshot |
| **ShootKaro sits on a `hostingersite.com` address** | Hostinger | Needs its real domain before listing |
| **Book A Plot's link resolves to Mondato** | live site today | Fix or remove — a wrong link is worse than a missing one |

## 5. Trust signals we already have and don't use

- **Testimonials are already in the database** (`Testimonial` table, `/testimonials`) but
  are not connected to projects. A quote on the project it refers to is far more
  persuasive than a wall of quotes elsewhere. The `quoteText/quoteName/quoteRole` fields
  on `CaseStudy` exist for exactly this and sit empty.
- **No client logos.** A logo strip above the grid communicates range in one glance.
- **NDA work is invisible.** The `confidential` flag exists; using it on work you cannot
  name still demonstrates volume honestly.

## 6. Reliability — the part clients notice and you don't

Today's checks found **mgmpackaging.in down** (two 60-second timeouts; its last build
succeeded, so the Node app has stopped) and earlier found **dead or wrong links**
(`relyos`, `amit-electricals` 500; `velvet`, `nova` 404; `bookaplot` serving Mondato).

A portfolio linking to a dead client site damages you more than an empty portfolio.

**Fix:** `scripts/check-links.mjs` that walks every published `liveUrl`, follows redirects
and reports non-200s, run before each deploy and weekly. Optionally have it mark a project
unpublished automatically rather than showing a broken link.

**Also worth recording:** a `<name>.vercel.app` alias is globally unique and may belong to
a stranger — seven of ours did. Any new project's URL gets verified against the Vercel API
before it is published, not assumed from the project name.

## 7. Accessibility and interaction detail

- **Alt text is just the client name.** It should describe the image: "Homepage of Oaklen Furniture, showing the hand-built sofa collection."
- **Cards need a visible focus ring** for keyboard users; hover is styled, focus is not.
- **Check contrast** on the `text-mist` platform label and filter chips at small sizes.
- **External links** should announce themselves to screen readers, not only with "↗".
- **An empty filter** is handled, but the grid does not announce the count change to
  assistive tech — a polite live region fixes it.

## 8. Order of work

| # | Work | Effort | Impact |
|---|---|---|---|
| 1 | Re-shoot with overlays hidden, hero crop, consistent ratio | 3h | **Highest** — this is what people see |
| 2 | Uniform frame treatment on cards | 2h | High |
| 3 | `next/image` with sizes and lazy loading | 1h | High — page weight and Core Web Vitals |
| 4 | Per-project OG image + JSON-LD | 3h | High — every shared link |
| 5 | Link checker, run before deploy | 2h | High — prevents the worst failure |
| 6 | Content pass: years, 3 thin entries, summary voice | you + 2h | High |
| 7 | Testimonials attached to projects; logo strip | 3h | Medium |
| 8 | Accessibility pass | 2h | Medium |

Roughly **two days**, of which steps 1–3 deliver most of the visible difference.

## 9. What I would not do

- **No fake metrics.** Two projects have real numbers; the rest should show none.
- **No invented totals.** The page says "Many more built and delivered" in words for this
  reason, and every number on it is counted from the data.
- **No stock photography or mockups of work that does not exist.** Every image is a
  screenshot of something live.
