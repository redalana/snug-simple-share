import { useEffect } from "react";
import { geoService } from "@/lib/services/geoService";
import {
  DEFAULT_LOCALE,
  localeFromPath,
  localizePath,
  readSavedLocale,
  currentPathIn,
} from "@/lib/i18n";
import { pickLanguage } from "@/lib/i18n/detect";

const BOT_UA = /bot|crawl|spider|slurp|lighthouse|facebookexternalhit|preview/i;

/**
 * Picks the visitor's language once per page load (mounted in __root):
 * saved manual choice → country → browser language → English. A URL that
 * already names a language (/fr, /es) is always respected. Also keeps plain
 * <a href="/…"> links inside the current language.
 */
export function LanguageBootstrap() {
  useEffect(() => {
    const urlLocale = localeFromPath(window.location.pathname);
    if (urlLocale !== DEFAULT_LOCALE) return;
    if (BOT_UA.test(navigator.userAgent)) return;

    const saved = readSavedLocale();
    if (saved) {
      if (saved !== DEFAULT_LOCALE) window.location.replace(currentPathIn(saved));
      return;
    }

    let cancelled = false;
    void geoService.detectCountry().then((c) => {
      if (cancelled) return;
      const lang = pickLanguage({
        country: c.source === "ip" ? c.iso2 : null,
        browserLanguages: navigator.languages ?? [navigator.language],
      });
      if (lang !== DEFAULT_LOCALE && localeFromPath(window.location.pathname) === DEFAULT_LOCALE) {
        window.location.replace(currentPathIn(lang));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const fix = (e: Event) => {
      const locale = localeFromPath(window.location.pathname);
      if (locale === DEFAULT_LOCALE) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      const next = localizePath(href, locale);
      if (next !== href) a.setAttribute("href", next);
    };
    // Capture phase, so the corrected href is the one the browser follows.
    document.addEventListener("click", fix, true);
    document.addEventListener("auxclick", fix, true);
    document.addEventListener("contextmenu", fix, true);
    return () => {
      document.removeEventListener("click", fix, true);
      document.removeEventListener("auxclick", fix, true);
      document.removeEventListener("contextmenu", fix, true);
    };
  }, []);

  return null;
}
