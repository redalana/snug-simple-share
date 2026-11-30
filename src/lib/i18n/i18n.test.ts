import { describe, expect, test } from "bun:test";
import { localeFromPath, localizePath, stripLocale } from "./locales";
import { pickLanguage } from "./detect";
import { en } from "./messages/en";
import { fr } from "./messages/fr";
import { es } from "./messages/es";

describe("language addresses", () => {
  test("English keeps its existing URLs", () => {
    expect(localizePath("/about", "en")).toBe("/about");
    expect(localizePath("/fr/about", "en")).toBe("/about");
  });
  test("French and Spanish prefix the same page, keeping query and hash", () => {
    expect(localizePath("/products?q=FD20#top", "fr")).toBe("/fr/products?q=FD20#top");
    expect(localizePath("/", "es")).toBe("/es");
    expect(localizePath("/fr/products/x", "es")).toBe("/es/products/x");
  });
  test("files, external links and machine endpoints are never prefixed", () => {
    expect(localizePath("/brochure.pdf", "fr")).toBe("/brochure.pdf");
    expect(localizePath("/sitemap.xml", "es")).toBe("/sitemap.xml");
    expect(localizePath("https://example.com/a", "fr")).toBe("https://example.com/a");
    expect(localizePath("/api/public/x", "fr")).toBe("/api/public/x");
  });
  test("reads and strips the prefix", () => {
    expect(localeFromPath("/fr/about")).toBe("fr");
    expect(localeFromPath("/es")).toBe("es");
    expect(localeFromPath("/french-page")).toBe("en");
    expect(stripLocale("/es")).toBe("/");
    expect(stripLocale("/fr/about")).toBe("/about");
  });
});

describe("automatic language choice", () => {
  test("a saved manual choice always wins", () => {
    expect(pickLanguage({ saved: "en", country: "fr", browserLanguages: ["fr-FR"] })).toBe("en");
  });
  test("French- and Spanish-speaking countries choose their language", () => {
    expect(pickLanguage({ country: "sn", browserLanguages: ["en-US"] })).toBe("fr");
    expect(pickLanguage({ country: "mx", browserLanguages: ["en-US"] })).toBe("es");
  });
  test("other or ambiguous countries fall through to the browser language", () => {
    expect(pickLanguage({ country: "ca", browserLanguages: ["fr-CA"] })).toBe("fr");
    expect(pickLanguage({ country: "ma", browserLanguages: ["en-GB"] })).toBe("en");
    expect(pickLanguage({ country: "jo", browserLanguages: ["es-ES"] })).toBe("es");
  });
  test("anything else, or nothing detected, is English", () => {
    expect(pickLanguage({ country: "de", browserLanguages: ["de-DE"] })).toBe("en");
    expect(pickLanguage({})).toBe("en");
  });
});

describe("translations stay complete", () => {
  // An empty object in English is a translation overlay (keyed by an id or by
  // the English option value); only French and Spanish fill it.
  const keys = (o: object, ref: object | undefined, p = ""): string[] =>
    Object.entries(o).flatMap(([k, v]) => {
      const r = ref ? (ref as Record<string, unknown>)[k] : undefined;
      if (r && typeof r === "object" && !Array.isArray(r) && Object.keys(r).length === 0) return [`${p}${k}`];
      return v && typeof v === "object" ? keys(v as object, r as object | undefined, `${p}${k}.`) : [`${p}${k}`];
    });
  const get = (dict: object, k: string) =>
    k.split(".").reduce<unknown>((o, part) => (o as Record<string, unknown>)[part], dict);

  test("French and Spanish have every English key and no empty text", () => {
    const want = keys(en, en).sort();
    for (const dict of [fr, es]) {
      expect(keys(dict, en).sort()).toEqual(want);
      for (const k of keys(dict, en)) {
        const v = get(dict, k);
        if (typeof v === "string") expect(v.trim() === "").toBe(false);
      }
    }
  });

  test("arrays line up with English item for item", () => {
    for (const dict of [fr, es]) {
      for (const k of keys(en, en)) {
        const v = get(en, k);
        if (Array.isArray(v)) expect((get(dict, k) as unknown[]).length).toBe(v.length);
      }
    }
  });
});
