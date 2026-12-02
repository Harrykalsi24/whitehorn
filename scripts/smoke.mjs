#!/usr/bin/env node
/**
 * Smoke test: guards the catalogue data in src/components/sites/whitehorn/data.ts.
 * - Every product image + its thumbnail exists on disk.
 * - Every product categorySlug is a known filter/aisle slug.
 * - Every filter slug (except "all") has an aisle.
 * - No TODO/FIXME left in src/.
 * Run: `node scripts/smoke.mjs` (also runs in CI).
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = join(root, "src/components/sites/whitehorn/data.ts");
const data = readFileSync(dataPath, "utf8");
const failures = [];
const fail = (msg) => failures.push(msg);

// Split the file into its three slug-bearing sections (in file order).
const filterSection = data.split("FILTER_CATEGORIES")[1].split("FEATURED_PRODUCTS")[0];
const productsSection = data.split("FEATURED_PRODUCTS")[1].split("AISLES")[0];
const aislesSection = data.split("AISLES")[1];

const slugs = (text) => [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const filterSlugs = slugs(filterSection);
const aisleSlugs = slugs(aislesSection);

const products = [...productsSection.matchAll(/categorySlug:\s*"([^"]+)"[\s\S]*?image:\s*"([^"]+)"/g)].map(
  ([, categorySlug, image]) => ({ categorySlug, image })
);
if (products.length === 0) fail("no products parsed from data.ts");

for (const { categorySlug, image } of products) {
  if (!filterSlugs.includes(categorySlug)) fail(`unknown filter slug: ${categorySlug}`);
  if (!aisleSlugs.includes(categorySlug)) fail(`no aisle for slug: ${categorySlug}`);
  const imagePath = join(root, "public", image.replace(/^\//, ""));
  if (!existsSync(imagePath)) fail(`missing image file: ${image}`);
  const thumbPath = imagePath.replace(/\.(jpg|jpeg|png|webp)$/i, "-thumb.webp");
  if (!existsSync(thumbPath)) fail(`missing thumbnail file: ${thumbPath}`);
}
for (const slug of filterSlugs) {
  if (slug !== "all" && !aisleSlugs.includes(slug)) fail(`filter slug has no aisle: ${slug}`);
}

// No TODO/FIXME in src/.
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
for (const file of walk(join(root, "src"))) {
  const text = readFileSync(file, "utf8");
  if (/\b(TODO|FIXME)\b/.test(text)) fail(`TODO/FIXME in ${file}`);
}

if (failures.length > 0) {
  console.error(`smoke: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`smoke: OK (${products.length} products, ${aisleSlugs.length} aisles)`);
