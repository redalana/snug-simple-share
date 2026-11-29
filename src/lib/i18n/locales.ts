/**
 * Locale primitives shared by the router rewrite, the language selector and
 * SEO. English lives at the existing URLs; French and Spanish add a /fr or
 * /es prefix in front of the same path.
 */
export const LOCALES = ["en", "fr", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  es: "Español",
};

const PREFIXED: readonly Locale[] = ["fr", "es"];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Locale named by the first path segment; English when there is none. */
export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split(/[/?#]/)[1]?.toLowerCase();
  return seg && (PREFIXED as readonly string[]).includes(seg) ? (seg as Locale) : DEFAULT_LOCALE;
}

/** Path without its locale prefix ("/fr/about" → "/about", "/es" → "/"). */
export function stripLocale(pathname: string): string {
  const l = localeFromPath(pathname);
  if (l === DEFAULT_LOCALE) return pathname || "/";
  const rest = pathname.slice(l.length + 1);
  if (!rest) return "/";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

/**
 * Internal links that never get a prefix: files (anything with an extension
 * in the last segment, e.g. PDFs, sitemap.xml) and machine endpoints.
 */
function isUnlocalizable(path: string): boolean {
  if (/^\/(api|_serverFn|assets|\.well-known|\.mcp)(\/|$)/.test(path)) return true;
  const last = path.split("/").pop() ?? "";
  return /\.[a-z0-9]{2,5}$/i.test(last);
}

/**
 * Same page in another language. Accepts "/path?query#hash"; leaves
 * external URLs, mailto/tel, pure hashes and files untouched.
 */
export function localizePath(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const m = /^([^?#]*)(.*)$/.exec(href);
  const rawPath = m?.[1] || "/";
  const tail = m?.[2] ?? "";
  if (isUnlocalizable(rawPath)) return href;
  const base = stripLocale(rawPath);
  if (locale === DEFAULT_LOCALE) return base + tail;
  return (base === "/" ? `/${locale}` : `/${locale}${base}`) + tail;
}
