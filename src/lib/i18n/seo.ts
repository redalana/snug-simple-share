import { SITE_URL } from "@/lib/seo";
import { DEFAULT_LOCALE, LOCALES, localizePath, type Locale } from "./locales";

/**
 * Head tags for a page whose French and Spanish versions are fully
 * translated: self-canonical per language, hreflang to every version, and
 * robots "index, follow" overriding the root's noindex for /fr and /es.
 * Only call it from routes listed as translated in AGENTS.md.
 */
export function translatedPageLinks(path: string, locale: Locale) {
  return [
    { rel: "canonical", href: SITE_URL + localizePath(path, locale) },
    ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: SITE_URL + localizePath(path, l) })),
    { rel: "alternate", hrefLang: "x-default", href: SITE_URL + localizePath(path, DEFAULT_LOCALE) },
  ];
}

export function translatedPageRobots(locale: Locale) {
  return locale === DEFAULT_LOCALE ? [] : [{ name: "robots", content: "index, follow" }];
}

/** og:locale values for each language. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", fr: "fr_FR", es: "es_ES" };

/**
 * Pages whose French and Spanish versions are fully translated and
 * browser-checked. Their routes call translatedPageLinks/Robots, and the
 * sitemap lists their /fr and /es addresses. Add a path only when it is done.
 */
export const TRANSLATED_PATHS: readonly string[] = ["/", "/contact", "/about", "/services", "/after-sales", "/turnkey"];
