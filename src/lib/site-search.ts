/**
 * Header search. Builds an in-memory index from the site's existing data
 * sources (products, catalog library, articles, categories, programs, brands,
 * main pages) — no separate search database, and every result links to a page
 * that already exists. Loaded on demand by the header search field.
 */
import { PRODUCTS, productSlug } from "./products";
import { publishedCatalogs } from "./catalog-library";
import { ARTICLES } from "./blog";
import { CLINICAL_PROGRAMS } from "./clinical-programs";
import { BRANDS_LIST } from "./brands-data";
import { NAV, PRODUCT_CATEGORIES } from "@/components/site/header/nav-data";

export type SearchKind = "Product" | "Category" | "Brand" | "Catalog" | "Article" | "Program" | "Page";

export type SearchItem = {
  kind: SearchKind;
  title: string;
  subtitle?: string;
  href: string;
  image?: string;
  /** Strongest fields: title, model. */
  primary: string;
  /** Manufacturer, category, other descriptive fields. */
  secondary: string;
  /** Keywords and longer descriptive text. */
  extra: string;
};

const KIND_WEIGHT: Record<SearchKind, number> = {
  Product: 6,
  Category: 5,
  Brand: 4,
  Program: 3,
  Catalog: 3,
  Page: 2,
  Article: 1,
};

/** Lowercase, strip accents, and turn punctuation into spaces. */
export function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** "FD 10/10" and "fd10-10" both become "fd1010" so model numbers match however typed. */
function compact(text: string): string {
  return normalize(text).replace(/ /g, "");
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const p of PRODUCTS) {
    items.push({
      kind: "Product",
      title: p.name,
      subtitle: [p.brand, p.category, p.model].filter(Boolean).join(" · "),
      href: `/products/${productSlug(p)}`,
      image: p.image,
      primary: `${p.name} ${p.model}`,
      secondary: `${p.brand} ${p.category} ${p.systemType} ${p.specialty.join(" ")}`,
      extra: `${p.keywords} ${p.subtitle}`,
    });
  }

  for (const c of PRODUCT_CATEGORIES) {
    items.push({
      kind: "Category",
      title: c.label,
      subtitle: "Product category",
      href: c.seoPath,
      primary: c.label,
      secondary: c.category ?? "",
      extra: "",
    });
  }

  for (const b of BRANDS_LIST) {
    const name = b.sub ? `${b.name} ${b.sub}` : b.name;
    items.push({
      kind: "Brand",
      title: name,
      subtitle: "Manufacturer",
      href: b.href,
      primary: name,
      secondary: "",
      extra: "",
    });
  }

  for (const e of publishedCatalogs()) {
    items.push({
      kind: "Catalog",
      title: e.title,
      subtitle: [e.manufacturer, e.equipmentType].filter(Boolean).join(" �� "),
      href: `/catalog-library/${e.slug}`,
      primary: `${e.title} ${e.model ?? ""}`,
      secondary: e.manufacturer,
      extra: e.description ?? "",
    });
  }

  for (const prog of CLINICAL_PROGRAMS) {
    items.push({
      kind: "Program",
      title: prog.name,
      subtitle: "Clinical program",
      href: prog.path,
      primary: prog.name,
      secondary: `${prog.headline} ${prog.headlineAccent}`,
      extra: prog.intro,
    });
  }

  for (const n of NAV) {
    if (n.href === "/") continue;
    items.push({
      kind: "Page",
      title: n.label,
      subtitle: "Page",
      href: n.href,
      primary: n.label,
      secondary: "",
      extra: "",
    });
  }

  for (const a of ARTICLES) {
    items.push({
      kind: "Article",
      title: a.title,
      subtitle: a.category,
      href: `/blog/${a.slug}`,
      image: a.coverImage,
      primary: a.title,
      secondary: `${a.category} ${a.focus ?? ""}`,
      extra: a.excerpt,
    });
  }

  return items;
}

type Prepared = { item: SearchItem; p: string; s: string; x: string; pc: string; all: string };

const preparedCache = new WeakMap<SearchItem[], Prepared[]>();

function prepare(index: SearchItem[]): Prepared[] {
  const cached = preparedCache.get(index);
  if (cached) return cached;
  const out = index.map((item) => {
    const p = normalize(item.primary);
    const s = normalize(item.secondary);
    const x = normalize(item.extra);
    const all = `${p} ${s} ${x}`;
    return { item, p, s, x, pc: compact(item.primary), all: `${all} ${compact(all)}` };
  });
  preparedCache.set(index, out);
  return out;
}

/**
 * Every word of the query must appear somewhere in an item (AND match).
 * Ranking: title/model matches > manufacturer/category > keywords, then by
 * content type (products first).
 */
export function searchSite(index: SearchItem[], query: string, limit = 8): SearchItem[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  if (terms.length === 0) return [];
  const whole = compact(query);

  const scored: { item: SearchItem; score: number }[] = [];
  for (const e of prepare(index)) {
    let score = 0;
    let ok = true;
    for (const t of terms) {
      if (e.p.split(" ").some((w) => w.startsWith(t))) score += 10;
      else if (e.p.includes(t)) score += 6;
      else if (e.s.includes(t)) score += 4;
      else if (e.x.includes(t)) score += 1;
      else if (e.all.includes(t)) score += 1;
      else {
        ok = false;
        break;
      }
    }
    // A query typed as one run, e.g. "fd2010" or "xper fd10", across spacing.
    if (!ok && whole.length >= 3 && e.pc.includes(whole)) {
      ok = true;
      score = 8;
    }
    if (!ok) continue;
    if (whole.length >= 3 && e.pc.includes(whole)) score += 5;
    scored.push({ item: e.item, score: score * 10 + KIND_WEIGHT[e.item.kind] });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
