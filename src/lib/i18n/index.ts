import { useRouterState } from "@tanstack/react-router";
import { en, type Messages } from "./messages/en";
import { fr } from "./messages/fr";
import { es } from "./messages/es";
import {
  DEFAULT_LOCALE,
  isLocale,
  localeFromPath,
  localizePath,
  stripLocale,
  type Locale,
} from "./locales";

export * from "./locales";
export type { Messages };

export const MESSAGES: Record<Locale, Messages> = { en, fr, es };

/** Language of the page being shown, read from its public URL (/fr, /es). */
export function useLocale(): Locale {
  return useRouterState({ select: (s) => localeFromPath(s.location.publicHref) });
}

/** Interface text for the current page's language. */
export function useT(): Messages {
  return MESSAGES[useLocale()];
}

/** Prefixes a plain internal href (an <a>, not a <Link>) with the current language. */
export function useLocalizeHref(): (href: string) => string {
  const locale = useLocale();
  return (href) => localizePath(href, locale);
}

// ---- Manual choice, remembered in the browser --------------------------

const PREF_KEY = "af-lang";

export function readSavedLocale(): Locale | null {
  try {
    const v = localStorage.getItem(PREF_KEY);
    return isLocale(v) ? v : null;
  } catch {
    return null;
  }
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(PREF_KEY, locale);
  } catch {
    /* storage blocked: the choice still applies to this page view */
  }
}

/** Current page in another language: same path, query and hash. */
export function currentPathIn(locale: Locale): string {
  const { pathname, search, hash } = window.location;
  return localizePath(stripLocale(pathname) + search + hash, locale);
}

/** Visitor picked a language: remember it and reload the page in it. */
export function switchLocale(locale: Locale): void {
  saveLocale(locale);
  const target = currentPathIn(locale);
  if (target !== window.location.pathname + window.location.search + window.location.hash) {
    window.location.assign(target);
  }
}

export { DEFAULT_LOCALE };

// ---- Shared helpers for forms -------------------------------------------

/** Country name in the page's language, from its ISO 3166 two-letter code. */
export function countryNameIn(locale: Locale, iso2: string, fallback: string): string {
  if (locale === "en") return fallback;
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(iso2.toUpperCase()) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Visitor-facing text for a failed lead save, in the page's language. */
export function leadFailureText(m: Messages, reason: "rate_limited" | "failed"): string {
  return reason === "rate_limited" ? m.form.rateLimited : m.form.failed;
}
