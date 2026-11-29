/**
 * geoService — the single visitor-country detector used by every form.
 *
 * Source: api.country.is (free, keyless, country-level IP lookup; only the
 * request IP is seen — no form data is sent). One lookup per browser session,
 * shared by all callers. Falls back to the browser locale, then to null so
 * forms leave the country empty for manual selection. Never a fixed default.
 */

export interface DetectedCountry {
  /** ISO 3166-1 alpha-2 code, lowercase (e.g. "jo", "eg"), or null if unknown. */
  iso2: string | null;
  source: "ip" | "locale" | "none";
}

export interface GeoService {
  detectCountry(): Promise<DetectedCountry>;
}

const CACHE_KEY = "af-ip-country";
const TIMEOUT_MS = 4000;
let pending: Promise<DetectedCountry> | null = null;

function countryFromLocale(): string | null {
  try {
    const locales = navigator.languages ?? [navigator.language];
    for (const loc of locales) {
      const region = loc.split("-")[1];
      if (region && /^[a-z]{2}$/i.test(region)) return region.toLowerCase();
    }
  } catch {
    /* noop */
  }
  return null;
}

async function lookup(): Promise<DetectedCountry> {
  if (typeof window === "undefined") return { iso2: null, source: "none" };
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached && /^[a-z]{2}$/.test(cached)) return { iso2: cached, source: "ip" };
  } catch {
    /* storage blocked */
  }
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch("https://api.country.is/", { signal: ctrl.signal, credentials: "omit" });
    if (r.ok) {
      const d = (await r.json()) as { country?: string };
      const iso = d.country?.toLowerCase();
      if (iso && /^[a-z]{2}$/.test(iso)) {
        try {
          sessionStorage.setItem(CACHE_KEY, iso);
        } catch {
          /* noop */
        }
        return { iso2: iso, source: "ip" };
      }
    }
  } catch {
    /* blocked, offline or timed out */
  } finally {
    clearTimeout(t);
  }
  const loc = countryFromLocale();
  return loc ? { iso2: loc, source: "locale" } : { iso2: null, source: "none" };
}

export const geoService: GeoService = {
  detectCountry() {
    if (!pending) {
      pending = lookup();
      // Allow a retry later in the session if nothing was found.
      pending.then((r) => {
        if (r.source !== "ip") pending = null;
      });
    }
    return pending;
  },
};
