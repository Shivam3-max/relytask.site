/**
 * Writes the technology-stack brand marks into public/stack as plain SVG files.
 *
 * Run at author time only — the generated files are committed, so the site
 * build never needs simple-icons. That matters on Hostinger, where native and
 * dev dependencies are the fragile part of the build.
 *
 *   node scripts/gen-stack-icons.mjs
 */
import { writeFile, mkdir } from "node:fs/promises";
import * as si from "simple-icons";

const ICONS = {
  react: "react", nextjs: "nextdotjs", angular: "angular", vue: "vuedotjs",
  laravel: "laravel", node: "nodedotjs", php: "php", python: "python",
  shopify: "shopify", woocommerce: "woo", wordpress: "wordpress",
  // Payments: the capability band names what the stores actually run on.
  razorpay: "razorpay",
  flutter: "flutter", mysql: "mysql", postgresql: "postgresql",
  mongodb: "mongodb", redis: "redis",
};

await mkdir("public/stack", { recursive: true });
let n = 0;
for (const [name, slug] of Object.entries(ICONS)) {
  const icon = si["si" + slug[0].toUpperCase() + slug.slice(1)];
  if (!icon) throw new Error(`simple-icons has no mark for ${slug}`);
  // Next.js and Angular are near-black; on a white tile they read as a blob,
  // so they keep the brand hex but everything else does too — consistency
  // matters more here than nudging individual marks.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#${icon.hex}" role="img" aria-label="${icon.title}"><title>${icon.title}</title><path d="${icon.path}"/></svg>`;
  await writeFile(`public/stack/${name}.svg`, svg);
  n++;
}
console.log(`${n} stack icons → public/stack/`);
