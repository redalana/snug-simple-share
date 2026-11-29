import { describe, expect, test } from "bun:test";
import { buildSearchIndex, searchSite } from "./site-search";
import { PRODUCTS, productSlug } from "./products";

const index = buildSearchIndex();

describe("header search", () => {
  test("every product is searchable by its exact name and links to its own page", () => {
    for (const p of PRODUCTS) {
      const hrefs = searchSite(index, p.name, 50).map((r) => r.href);
      expect(hrefs.includes(`/products/${productSlug(p)}`)).toBe(true);
    }
  });

  test("finds products by manufacturer", () => {
    const res = searchSite(index, "philips", 50).filter((r) => r.kind === "Product");
    const expected = PRODUCTS.filter((p) => p.brand.toLowerCase().includes("philips")).length;
    expect(expected > 0).toBe(true);
    expect(res.length).toBe(expected);
  });

  test("finds products by model however it is typed", () => {
    const withModel = PRODUCTS.find((p) => /fd20/i.test(p.model));
    expect(withModel === undefined).toBe(false);
    for (const q of ["FD20", "fd 20", "Xper FD20"]) {
      const hrefs = searchSite(index, q, 50).map((r) => r.href);
      expect(hrefs.includes(`/products/${productSlug(withModel!)}`)).toBe(true);
    }
  });

  test("finds a category by keyword", () => {
    const res = searchSite(index, "MRI");
    expect(res.some((r) => r.href === "/products/mri-scanners")).toBe(true);
  });

  test("returns nothing for text that matches no content", () => {
    expect(searchSite(index, "zzqx unknownterm")).toEqual([]);
  });

  test("empty query returns no results", () => {
    expect(searchSite(index, "   ")).toEqual([]);
  });
});
