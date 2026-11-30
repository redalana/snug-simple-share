import { describe, expect, test } from "bun:test";
import { fr } from "./messages/fr";
import { es } from "./messages/es";
import { CLINICAL_SOLUTIONS } from "@/lib/clinical-solutions";

// Overlays are keyed by the ids of the English data they translate; a missing
// id would silently show English on a French or Spanish page.
describe("content overlays cover every English item", () => {
  test("homepage clinical solutions", () => {
    for (const d of [fr, es]) {
      for (const s of CLINICAL_SOLUTIONS) {
        const x = d.home.clinical.items[s.id];
        expect(x !== undefined).toBe(true);
        expect(x?.highlights.length).toBe(s.highlights.length);
      }
    }
  });

  test("homepage solution categories", () => {
    const ids = ["cath-lab", "mri", "ct", "pet-ct", "mammography", "c-arm", "x-ray", "dexa", "lithotripsy"];
    for (const d of [fr, es]) for (const id of ids) expect(d.home.solutions.items[id] !== undefined).toBe(true);
  });

  test("form option values keep English values but show translated names", () => {
    for (const d of [fr, es]) {
      for (const v of ["Hospital", "Distributor", "Doctor", "Government", "Other"])
        expect(d.quote.profiles[v] !== undefined).toBe(true);
      for (const v of ["Hospital", "Doctor", "Distributor", "Dealer", "Government Organization", "Other"])
        expect(d.contactForm.types[v] !== undefined).toBe(true);
    }
  });
});
