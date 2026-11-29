import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";

/**
 * Countries where French or Spanish is clearly the working business language.
 * Countries with several common languages (Canada, Belgium, Switzerland,
 * Luxembourg, Cameroon, Rwanda, Burundi, Mauritius, Seychelles, Vanuatu,
 * Lebanon, USA, Andorra) and the Maghreb (Morocco, Algeria, Tunisia,
 * Mauritania) are deliberately absent: the browser language decides there.
 */
export const FRENCH_COUNTRIES: ReadonlySet<string> = new Set([
  "fr", "mc", "sn", "ci", "ml", "bf", "ne", "gn", "bj", "tg", "ga", "cg", "cd",
  "cf", "td", "dj", "km", "mg", "ht",
  // French overseas departments and territories
  "gp", "mq", "gf", "re", "yt", "pm", "bl", "mf", "wf", "pf", "nc", "tf",
]);

export const SPANISH_COUNTRIES: ReadonlySet<string> = new Set([
  "es", "mx", "gt", "hn", "sv", "ni", "cr", "pa", "cu", "do", "pr", "co", "ve",
  "ec", "pe", "bo", "cl", "ar", "uy", "py", "gq",
]);

export function languageForCountry(iso2: string | null | undefined): Locale | null {
  if (!iso2) return null;
  const c = iso2.toLowerCase();
  if (FRENCH_COUNTRIES.has(c)) return "fr";
  if (SPANISH_COUNTRIES.has(c)) return "es";
  return null;
}

export function languageForBrowser(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const base = tag.split("-")[0]?.toLowerCase();
    if (base === "fr" || base === "es" || base === "en") return base;
  }
  return DEFAULT_LOCALE;
}

/**
 * Priority: saved manual choice → country → browser language → English.
 */
export function pickLanguage(input: {
  saved?: string | null;
  country?: string | null;
  browserLanguages?: readonly string[];
}): Locale {
  if (isLocale(input.saved)) return input.saved;
  return languageForCountry(input.country) ?? languageForBrowser(input.browserLanguages ?? []);
}
