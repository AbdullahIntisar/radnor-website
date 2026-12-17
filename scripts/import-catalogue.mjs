/**
 * Excel → products.json / categories.json
 *
 *   npm run catalogue              import and write the JSON files
 *   npm run catalogue -- --dry-run only write the report, change nothing
 *
 * Column names, sheets and image folders are set in scripts/catalogue.config.mjs.
 * Every run writes catalogue/import-report.md and backs up the old JSON files first.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import path from "node:path";
import readExcelFile from "read-excel-file/node";
import config from "./catalogue.config.mjs";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const PRODUCTS_FILE = path.join(ROOT, "src/data/products.json");
const CATEGORIES_FILE = path.join(ROOT, "src/data/categories.json");
const REPORT_FILE = path.join(ROOT, "catalogue/import-report.md");
const IMAGE_EXT = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"]);

/* ---------- helpers ---------- */

const headerKey = (v) => String(v ?? "").toLowerCase().replace(/[\s._\-/]+/g, "");
const nameKey = (v) =>
  String(v ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "");
/** Looser key for category names: "Diagnostics" = "Diagnostic Instruments". */
const looseKey = (v) => nameKey(v).replace(/instruments?$/, "").replace(/s$/, "");
const codeKey = (v) => String(v ?? "").toLowerCase().replace(/\s+/g, "");
const clean = (v) => (v === null || v === undefined ? "" : String(v).replace(/\s+/g, " ").trim());

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** "TROEMNER" → "Troemner", "mayo scissors" stays as typed. Leaves mixed case alone. */
function tidyName(value) {
  if (value !== value.toUpperCase() || !/[A-Z]/.test(value)) return value;
  return value.toLowerCase().replace(/\b([a-z])/g, (c) => c.toUpperCase());
}

function readJson(file, fallback) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function listImages(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listImages(full, base);
    return IMAGE_EXT.has(path.extname(entry.name).toLowerCase()) ? [path.relative(base, full)] : [];
  });
}

/* ---------- 1. read Excel ---------- */

const excelPath = path.join(ROOT, config.excelFile);
if (!existsSync(excelPath)) {
  console.error(`Excel file not found: ${config.excelFile}\nPut the client's file there or change excelFile in scripts/catalogue.config.mjs.`);
  process.exit(1);
}

const report = { skipped: [], duplicates: [], extraColumns: new Set(), sheetsRead: [], sheetsIgnored: [] };
const fields = Object.keys(config.columns);
const allSheets = await readExcelFile(excelPath);
const sheets = config.sheets.length ? allSheets.filter((s) => config.sheets.includes(s.sheet)) : allSheets;

/** @type {{sheet:string,row:number,code:string,category:string,subcategory:string,name:string,description:string,uses:string,group:string}[]} */
const rows = [];

for (const { sheet, data } of sheets) {
  // The header row is the first row that has both a code and a name column.
  const headerIndex = data.findIndex((row) => {
    const keys = row.map(headerKey);
    return ["code", "name"].every((f) => config.columns[f].some((alias) => keys.includes(headerKey(alias))));
  });
  if (headerIndex === -1) {
    report.sheetsIgnored.push(sheet);
    continue;
  }
  report.sheetsRead.push(sheet);

  const headers = data[headerIndex].map(headerKey);
  const col = {};
  for (const field of fields) {
    col[field] = headers.findIndex((h) => config.columns[field].some((alias) => headerKey(alias) === h));
  }
  // Any other column with a header (Finish, Material, Pattern…) becomes a specification.
  const ignored = new Set((config.ignoreColumns ?? []).map(headerKey));
  const extraCols = [];
  data[headerIndex].forEach((h, i) => {
    if (clean(h) && !Object.values(col).includes(i) && !ignored.has(headerKey(h))) {
      extraCols.push({ index: i, label: tidyName(clean(h)) });
      report.extraColumns.add(clean(h));
    }
  });

  // Category / sub-category are often written once per block: carry them down.
  let lastCategory = col.category === -1 ? sheet : "";
  let lastSub = "";
  for (let r = headerIndex + 1; r < data.length; r++) {
    const get = (field) => (col[field] === -1 ? "" : clean(data[r][col[field]]));
    const values = fields.map(get);
    if (values.every((v) => !v)) continue; // empty row

    const category = get("category") || lastCategory;
    if (get("category") && get("category") !== lastCategory) lastSub = "";
    const subcategory = get("subcategory") || lastSub;
    lastCategory = category;
    lastSub = subcategory;

    const entry = {
      sheet,
      row: r + 1,
      code: get("code"),
      category,
      subcategory,
      name: tidyName(get("name")),
      description: get("description"),
      uses: get("uses"),
      group: get("group"),
      extras: extraCols
        .map(({ index, label }) => ({ label, value: clean(data[r][index]) }))
        .filter((e) => e.value),
    };
    if (!entry.code) report.skipped.push({ ...entry, reason: "no item code" });
    else if (!entry.name) report.skipped.push({ ...entry, reason: "no name" });
    else if (!entry.category) report.skipped.push({ ...entry, reason: "no category" });
    else rows.push(entry);
  }
}

if (rows.length === 0) {
  console.error("No product rows found. Check the column names in scripts/catalogue.config.mjs.");
  console.error(`Sheets read: ${report.sheetsRead.join(", ") || "none"} · ignored: ${report.sheetsIgnored.join(", ") || "none"}`);
  process.exit(1);
}

/* ---------- 2. duplicate item codes ---------- */

const seenCodes = new Map();
const uniqueRows = rows.filter((r) => {
  const key = codeKey(r.code);
  if (seenCodes.has(key)) {
    report.duplicates.push({ code: r.code, first: seenCodes.get(key), again: `${r.sheet} row ${r.row}` });
    return false;
  }
  seenCodes.set(key, `${r.sheet} row ${r.row}`);
  return true;
});

/* ---------- 3. categories ---------- */

const oldCategories = readJson(CATEGORIES_FILE, []);
const aliases = Object.fromEntries(Object.entries(config.categoryAliases ?? {}).map(([k, v]) => [nameKey(k), v]));
const categories = oldCategories.map((c) => ({ ...c, subcategories: [...c.subcategories] }));
const newCategories = [];
const newSubcategories = [];

function findCategory(excelName) {
  const target = nameKey(aliases[nameKey(excelName)] ?? excelName);
  let cat =
    categories.find((c) => nameKey(c.name) === target || nameKey(c.slug) === target) ??
    categories.find((c) => looseKey(c.name) === looseKey(target));
  if (!cat) {
    const name = aliases[nameKey(excelName)] ?? tidyName(excelName);
    const slug = slugify(name);
    cat = { id: `cat-${slug}`, name, slug, description: "", image: "", featured: false, subcategories: [] };
    categories.push(cat);
    newCategories.push(name);
  }
  return cat;
}

function findSubcategory(cat, excelName) {
  if (!excelName) return undefined;
  const target = nameKey(excelName);
  let sub =
    cat.subcategories.find((s) => nameKey(s.name) === target || nameKey(s.slug) === target) ??
    cat.subcategories.find((s) => looseKey(s.name) === looseKey(target));
  if (!sub) {
    const name = tidyName(excelName);
    const slug = slugify(name);
    sub = { id: `${cat.slug}--${slug}`, name, slug };
    cat.subcategories.push(sub);
    newSubcategories.push(`${cat.name} › ${name}`);
  }
  return sub;
}

/* ---------- 4. images ---------- */

const imageFiles = listImages(path.join(ROOT, config.imagesFolder));
const imagesByKey = new Map();
for (const rel of imageFiles) {
  const base = path.basename(rel, path.extname(rel));
  const key = codeKey(base.replace(/[-_ ]\d{1,2}$/, "")); // 01-101-2.webp → 01-101 (second photo)
  const exact = codeKey(base);
  const url = `${config.imagekitRoot}/${rel.split(path.sep).join("/")}`;
  for (const k of new Set([exact, key])) {
    if (!imagesByKey.has(k)) imagesByKey.set(k, []);
    imagesByKey.get(k).push(url);
  }
}
const usedImages = new Set();
const imagesFor = (...keys) => {
  const found = [];
  for (const k of keys.filter(Boolean).map(codeKey)) {
    // Main photo first: "01-110.webp" before "01-110-2.webp".
    const noExt = (u) => u.replace(/\.[a-z]+$/i, "");
    for (const url of [...(imagesByKey.get(k) ?? [])].sort((x, y) => noExt(x).localeCompare(noExt(y), "en", { numeric: true }))) {
      if (!found.includes(url)) found.push(url);
      usedImages.add(url);
    }
  }
  return found;
};

/* ---------- 5. group rows into products ---------- */

const groups = new Map();
for (const r of uniqueRows) {
  const key = r.group
    ? `g:${nameKey(r.group)}`
    : config.groupBySameName
      ? `n:${nameKey(r.category)}|${nameKey(r.subcategory)}|${nameKey(r.name)}`
      : `c:${codeKey(r.code)}`;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(r);
}

const oldProducts = new Map(readJson(PRODUCTS_FILE, []).map((p) => [p.id, p]));
const usedSlugs = new Set();
const products = [];
const noImages = [];

for (const groupRows of groups.values()) {
  const first = groupRows[0];
  const cat = findCategory(first.category);
  const sub = findSubcategory(cat, first.subcategory);
  const multi = groupRows.length > 1;

  let slug = slugify(first.name) || slugify(first.code);
  if (usedSlugs.has(`${cat.id}/${slug}`)) slug = `${slug}-${slugify(first.code)}`;
  usedSlugs.add(`${cat.id}/${slug}`);

  const images = imagesFor(first.group, ...groupRows.map((r) => r.code));
  if (images.length === 0) noImages.push(groupRows.map((r) => r.code).join(", "));

  // Extra columns: same value on every row → product specification; different → part of each code's description.
  const extraLabels = [...new Set(groupRows.flatMap((r) => r.extras.map((e) => e.label)))];
  const valueOf = (r, label) => r.extras.find((e) => e.label === label)?.value ?? "";
  const shared = extraLabels.filter((l) => new Set(groupRows.map((r) => valueOf(r, l))).size === 1);
  const perCode = extraLabels.filter((l) => !shared.includes(l));
  const specs = shared.map((label) => ({ label, value: valueOf(first, label) })).filter((s) => s.value);
  const variantText = (r) =>
    [r.description, ...perCode.map((l) => valueOf(r, l) && `${l}: ${valueOf(r, l)}`)].filter(Boolean).join(" · ");

  const id = first.code;
  const old = oldProducts.get(id) ?? {};

  // Uses: one entry per distinct text, with the codes it applies to (most products have one).
  const usesMap = new Map();
  for (const r of groupRows) if (r.uses) usesMap.set(r.uses, [...(usesMap.get(r.uses) ?? []), r.code]);
  const uses = [...usesMap].map(([text, codes]) => ({ text, codes }));
  products.push({
    id,
    slug,
    name: first.name,
    sku: first.code,
    categoryId: cat.id,
    ...(sub ? { subcategoryId: sub.id } : {}),
    ...(!multi && first.description ? { shortDescription: first.description } : {}),
    // Text written by hand in products.json survives a re-import.
    ...(old.description ? { description: old.description } : {}),
    ...(old.features ? { features: old.features } : {}),
    ...(uses.length ? { uses } : old.uses ? { uses: old.uses } : {}),
    images: images.length ? images : (old.images ?? []),
    ...(multi ? { variants: groupRows.map((r) => ({ sku: r.code, ...(variantText(r) ? { description: variantText(r) } : {}) })) } : {}),
    ...(specs.length ? { specifications: specs } : old.specifications ? { specifications: old.specifications } : {}),
    ...(old.documents ? { documents: old.documents } : {}),
    featured: old.featured ?? false,
    status: "active",
  });
}

/* ---------- 6. drop empty categories ---------- */

const usedCats = new Set(products.map((p) => p.categoryId));
const usedSubs = new Set(products.map((p) => p.subcategoryId).filter(Boolean));
const removedCategories = [];
const finalCategories = config.keepEmptyCategories
  ? categories
  : categories
      .filter((c) => (usedCats.has(c.id) ? true : (removedCategories.push(c.name), false)))
      .map((c) => ({ ...c, subcategories: c.subcategories.filter((s) => usedSubs.has(s.id)) }));

/* ---------- 7. write ---------- */

const unusedImages = imageFiles
  .map((rel) => `${config.imagekitRoot}/${rel.split(path.sep).join("/")}`)
  .filter((url) => !usedImages.has(url));
const variantProducts = products.filter((p) => p.variants).length;

const lines = [
  `# Catalogue import report`,
  ``,
  `${new Date().toISOString()} · ${DRY_RUN ? "DRY RUN (nothing written)" : "files updated"}`,
  ``,
  `- Excel: \`${config.excelFile}\` · sheets read: ${report.sheetsRead.join(", ")}${report.sheetsIgnored.length ? ` · ignored (no header row): ${report.sheetsIgnored.join(", ")}` : ""}`,
  `- Rows imported: **${uniqueRows.length}** item codes → **${products.length}** product pages (${variantProducts} with several codes)`,
  `- Categories: **${finalCategories.length}** · subcategories: **${finalCategories.reduce((n, c) => n + c.subcategories.length, 0)}**`,
  `- Images: ${imageFiles.length} files found, ${products.length - noImages.length} of ${products.length} products have a photo`,
  ``,
];
const section = (title, items, fmt = (x) => x) => {
  lines.push(`## ${title} (${items.length})`, "");
  if (items.length === 0) lines.push("None.", "");
  else lines.push(...items.slice(0, 300).map((x) => `- ${fmt(x)}`), items.length > 300 ? `- …and ${items.length - 300} more` : "", "");
};
section("Skipped rows", report.skipped, (s) => `${s.sheet} row ${s.row}: ${s.reason} (${[s.code, s.name].filter(Boolean).join(" · ") || "empty"})`);
section("Duplicate item codes (later rows skipped)", report.duplicates, (d) => `${d.code}: ${d.first}, again in ${d.again}`);
section("New categories (add a description in categories.json)", newCategories);
section("New subcategories", newSubcategories);
section("Categories hidden because they have no products", removedCategories);
section("Products without a photo (item codes)", noImages);
section("Image files that match no item code", unusedImages);
section("Extra Excel columns shown as specifications", [...report.extraColumns]);

mkdirSync(path.dirname(REPORT_FILE), { recursive: true });
writeFileSync(REPORT_FILE, lines.join("\n"));

if (!DRY_RUN) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupDir = path.join(ROOT, "catalogue/backup", stamp);
  mkdirSync(backupDir, { recursive: true });
  for (const f of [PRODUCTS_FILE, CATEGORIES_FILE]) if (existsSync(f)) copyFileSync(f, path.join(backupDir, path.basename(f)));
  writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2) + "\n");
  writeFileSync(CATEGORIES_FILE, JSON.stringify(finalCategories, null, 2) + "\n");
}

console.log(
  `${DRY_RUN ? "[dry run] " : ""}${uniqueRows.length} item codes → ${products.length} products in ${finalCategories.length} categories.`,
);
console.log(
  `Skipped ${report.skipped.length} rows, ${report.duplicates.length} duplicate codes, ${noImages.length} products without photos.`,
);
console.log(`Report: catalogue/import-report.md${DRY_RUN ? "" : " · backup of old JSON in catalogue/backup/"}`);
