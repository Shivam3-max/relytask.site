/**
 * Turns each raw capture into the two files the site actually serves:
 *
 *   <slug>.webp      1600w — detail page hero, and retina for cards
 *   <slug>-sm.webp    800w — what most cards download
 *
 * Playwright shoots at 3200×2000 (1600 CSS px at 2×), which is far more than a
 * card needs. Resizing here, on our machine, keeps the runtime free of native
 * image dependencies — Hostinger's old glibc already breaks Next's native
 * bindings, so next/image optimisation is not a safe bet there.
 *
 *   node scripts/resize-shots.mjs            # anything not yet resized
 *   node scripts/resize-shots.mjs --force    # redo everything
 *
 * Run it after scripts/shoot-projects.mjs. Safe to run twice: a file already
 * at 1600w is left alone unless --force.
 */
import { createRequire } from "node:module";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(HERE, "..", "public", "projects");
const WIDE = 1600;
const SMALL = 800;
const force = process.argv.includes("--force");

function loadSharp() {
  const require = createRequire(import.meta.url);
  try {
    return require("sharp");
  } catch {
    throw new Error(
      "sharp not found. It ships with Next.js — run npm install in this repo first.",
    );
  }
}

async function main() {
  const sharp = loadSharp();
  const files = (await readdir(DIR)).filter(
    (f) => f.endsWith(".webp") && !f.endsWith("-sm.webp"),
  );

  let done = 0;
  let saved = 0;
  for (const file of files) {
    const full = path.join(DIR, file);
    const slug = file.slice(0, -5);
    const smallPath = path.join(DIR, `${slug}-sm.webp`);

    // Read the bytes up front: on Windows, writing back to a path sharp still
    // has open fails with an opaque UNKNOWN error.
    const input = await readFile(full);
    const before = input.length;
    const meta = await sharp(input).metadata();
    if (!force && meta.width <= WIDE) {
      // Already processed on an earlier run.
      continue;
    }

    const wide = await sharp(input)
      .resize({ width: WIDE, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const small = await sharp(input)
      .resize({ width: SMALL, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();

    await writeFile(full, wide);
    await writeFile(smallPath, small);

    const after = wide.length + small.length;
    saved += before - after;
    done++;
    console.log(
      `  ${slug.padEnd(22)} ${(before / 1024).toFixed(0)} KB → ${(wide.length / 1024).toFixed(0)} + ${(small.length / 1024).toFixed(0)} KB`,
    );
  }

  console.log(
    done
      ? `\n${done} resized, ${(saved / 1024 / 1024).toFixed(1)} MB saved`
      : "Nothing to resize. Use --force to redo.",
  );
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
