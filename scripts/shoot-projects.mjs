/**
 * Captures each project's own homepage for its card and detail page.
 *
 * Playwright is not a dependency of this site — it is already installed in the
 * Sop-RelyTask repo next door, so this resolves it from there rather than
 * adding a heavy devDependency here:
 *
 *   node scripts/shoot-projects.mjs                 # every project missing a shot
 *   node scripts/shoot-projects.mjs --force         # re-shoot everything
 *   node scripts/shoot-projects.mjs oaklen candron  # just these slugs
 *
 * Output: public/projects/<slug>.webp, which is what imageUrl points at.
 * Committed to the repo, so there is no upload step and no Blob dependency.
 */
import { createRequire } from "node:module";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(ROOT, "public", "projects");

const PLAYWRIGHT_FROM = [
  path.resolve(ROOT, "..", "Sop-RelyTask", "node_modules", "playwright-core", "index.js"),
  path.resolve(ROOT, "..", "Sop-RelyTask", "node_modules", "playwright", "index.js"),
];

async function loadChromium() {
  const require = createRequire(import.meta.url);
  for (const candidate of PLAYWRIGHT_FROM) {
    try {
      return require(candidate).chromium;
    } catch {
      /* try the next one */
    }
  }
  try {
    return require("playwright").chromium;
  } catch {
    throw new Error(
      "Playwright not found. Install it here (npm i -D playwright) or keep the " +
        "Sop-RelyTask repo beside this one, which already has it.",
    );
  }
}

/** slug → homepage. Keep in step with docs/project-drafts.md. */
export const TARGETS = {
  // E-commerce & stores
  "oaklen-furniture": "https://oaklenfurniture.in",
  "helbrede-healthcare": "https://helbrede.vercel.app",
  fabrizo: "https://fabrizo-app.vercel.app",
  "brn-lifesciences": "https://brnlifesciences.com",
  femzou: "https://femzou.com",
  "b2b-store": "https://www.b2bstore.in",
  "helbrede-nutraherbs": "https://helbredenutraherbs.com",
  // Web apps & platforms
  himbridge: "https://himbridge.com",
  trendmehai: "https://trendmaihai.vercel.app",
  "gaur-gram": "https://gaurgram.vercel.app",
  "zen-g": "https://zen-orpin-six.vercel.app",
  finwise: "https://finwise-swart.vercel.app",
  // Our products
  "editing-os": "https://editing-os.relytask.com",
  shootkaro: "https://shootkaro.relytask.com",
  rely360: "https://rely360.in",
  // Websites
  candron: "https://candron.com",
  adwheeler: "https://adwheeler.in",
  "mgm-packaging": "https://www.mgmpackaging.in",
  mondato: "https://mondato.in",
  "travel-bellz": "https://travelbellz.com",
  "disha-clarity": "https://dishaclarity.com",
  paarth: "https://joinpaarth.com",
  vitreon: "https://vitreon.vercel.app",
  "nama-pharma": "https://nama-pharma.vercel.app",
  ayubalance: "https://ayubalance.vercel.app",
  wise369: "https://wise369.vercel.app",
  "iskcon-chandigarh": "https://iskcon-chd.vercel.app",
  "happiness-centre": "https://hapiness-centre.vercel.app",
  "vkk-products": "https://vkk-products.vercel.app",
  "pooja-punchhi": "https://pooja-punchhi.vercel.app",
  "drapes-and-fitouts": "https://drapesandfitouts.vercel.app",
  "sigma-crossroads": "https://sigma-crossroads.vercel.app",
  "kasauli-collection": "https://olive-greens.vercel.app",
  "eazy-plots": "https://eazy-plots-1.vercel.app",
};

/** 16:10 to match the card and detail-page frames; 2× for retina. */
const VIEWPORT = { width: 1600, height: 1000 };

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

/**
 * Other companies' furniture has no place in our portfolio: chat bubbles,
 * cookie bars, newsletter modals and sticky promo rails all get removed before
 * the shutter. Known vendors are matched by selector; anything else pinned to a
 * corner is caught by the sweep below.
 */
const CLEAN_PAGE = `
  [class*="whatsapp" i],[id*="whatsapp" i],
  [class*="crisp" i],[id*="crisp" i],
  [class*="tawk" i],[id*="tawk" i],
  [class*="intercom" i],[id*="intercom" i],
  [class*="drift" i],[class*="freshchat" i],[class*="zendesk" i],[class*="livechat" i],
  [class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i],[class*="gdpr" i],
  [class*="newsletter-popup" i],[class*="exit-intent" i],[class*="back-to-top" i],
  [role="dialog"],[aria-modal="true"] {
    display: none !important;
  }
  *,*::before,*::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important;
    scroll-behavior: auto !important;
  }
`;

async function prepare(page) {
  await page.addStyleTag({ content: CLEAN_PAGE });

  await page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Chat widgets are often web components, so their markup sits inside a
    // shadow root where querySelectorAll cannot reach. Walk into every shadow
    // root as well as the light DOM.
    const everything = [];
    const walk = (root, depth) => {
      if (depth > 6) return;
      for (const el of Array.from(root.querySelectorAll("*"))) {
        everything.push(el);
        if (el.shadowRoot) walk(el.shadowRoot, depth + 1);
      }
    };
    walk(document.body, 0);

    for (const el of everything) {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;

      // A small element parked in a corner is a widget, not content. Chat
      // bubbles are routinely iframes with no useful class name, so this
      // matches on shape and stacking rather than on the vendor.
      const small = r.width < vw * 0.45 && r.height < vh * 0.45;
      const inCorner = r.bottom > vh * 0.5 && (r.right > vw * 0.55 || r.left < vw * 0.45);
      const floatsAbove = Number(cs.zIndex) > 100;
      if (small && (inCorner || floatsAbove)) {
        el.style.setProperty("display", "none", "important");
        continue;
      }

      // A thin bar across the very top is usually a promo or cookie rail. The
      // real site header sits right below it and is worth keeping, so only the
      // topmost strip goes, and only when it is short.
      const fullWidthStrip = r.width > vw * 0.8 && r.height < 70 && r.top <= 2;
      if (fullWidthStrip) el.style.setProperty("display", "none", "important");
    }

    for (const frame of Array.from(document.querySelectorAll("iframe"))) {
      const r = frame.getBoundingClientRect();
      const corner = r.bottom > vh * 0.5 && r.width < vw * 0.5;
      const offscreen = !r.width || !r.height;
      if (corner || offscreen) frame.style.setProperty("display", "none", "important");
    }

    // Carousels: show the first slide rather than whatever was mid-transition.
    for (const track of Array.from(
      document.querySelectorAll('[class*="swiper-wrapper"],[class*="slick-track"],[class*="glide__slides"],[class*="embla__container"]'),
    )) {
      track.style.setProperty("transform", "translate3d(0,0,0)", "important");
      track.style.setProperty("transition", "none", "important");
    }

    // Pause anything playing so the frame is deterministic.
    for (const v of Array.from(document.querySelectorAll("video"))) {
      try {
        v.pause();
        v.currentTime = 0;
      } catch {
        /* cross-origin video */
      }
    }
  });
}

async function shoot(page, slug, url) {
  // Some sites never fire "load" (open connections from chat widgets or
  // trackers) and a few are slow to respond at all, so step down through
  // progressively weaker signals instead of failing the capture.
  let navigated = false;
  for (const waitUntil of ["load", "domcontentloaded", "commit"]) {
    try {
      await page.goto(url, { waitUntil, timeout: 45_000 });
      navigated = true;
      break;
    } catch {
      /* try a weaker signal */
    }
  }
  if (!navigated) throw new Error("could not load the page in 45s");
  if (page.url() === "about:blank") throw new Error("navigation did not start");

  // Nudge the page so lazy images above the fold load, then return to the top:
  // the hero is what the card shows.
  await page.waitForTimeout(1_800);
  await page.evaluate(async () => {
    window.scrollTo(0, 600);
    await new Promise((r) => setTimeout(r, 700));
    window.scrollTo(0, 0);
  });
  await prepare(page);
  await page.waitForTimeout(900);
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  // Chat bubbles and cookie bars often inject a second or two after load, so
  // sweep again immediately before the shutter.
  await prepare(page);
  await page.waitForTimeout(300);

  // The hero only — a whole page shrunk into a card is unreadable. Clipping to
  // the viewport gives every project the same 16:10 frame regardless of how
  // long its page runs.
  const buffer = await page.screenshot({
    type: "webp",
    quality: 80,
    animations: "disabled",
    caret: "hide",
    clip: { x: 0, y: 0, width: VIEWPORT.width, height: VIEWPORT.height },
    timeout: 60_000,
  });
  await writeFile(path.join(OUT, `${slug}.webp`), buffer);
  return buffer.length;
}

async function main() {
  const chromium = await loadChromium();
  await mkdir(OUT, { recursive: true });
  const existing = new Set(
    (await readdir(OUT).catch(() => [])).filter((f) => f.endsWith(".webp")).map((f) => f.slice(0, -5)),
  );

  const queue = Object.entries(TARGETS).filter(([slug]) => {
    if (only.length) return only.includes(slug);
    return force || !existing.has(slug);
  });

  if (!queue.length) {
    console.log("Nothing to capture. Use --force to re-shoot.");
    return;
  }

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
    // A real locale and timezone stop some sites showing a region picker.
    locale: "en-IN",
    timezoneId: "Asia/Kolkata",
    reducedMotion: "reduce",
    // Some hosts serve a stripped page to unknown agents; look like a browser.
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  });

  let ok = 0;
  const failed = [];
  for (const [slug, url] of queue) {
    const page = await context.newPage();
    try {
      const bytes = await shoot(page, slug, url);
      ok++;
      console.log(`  ✓ ${slug.padEnd(22)} ${(bytes / 1024).toFixed(0)} KB`);
    } catch (e) {
      failed.push([slug, e.message.split("\n")[0]]);
      console.log(`  ✗ ${slug.padEnd(22)} ${e.message.split("\n")[0]}`);
    } finally {
      await page.close();
    }
  }
  await browser.close();

  console.log(`\n${ok}/${queue.length} captured → public/projects/`);
  if (failed.length) {
    console.log("Failed:");
    for (const [slug, why] of failed) console.log(`  ${slug}: ${why}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
