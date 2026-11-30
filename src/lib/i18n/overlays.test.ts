import { describe, expect, test } from "bun:test";
import { fr } from "./messages/fr";
import { es } from "./messages/es";
import { CLINICAL_SOLUTIONS } from "@/lib/clinical-solutions";
import { CLINICAL_PROGRAMS } from "@/lib/clinical-programs";
import { FAQS } from "@/components/site/contact/data";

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

  test("contact page FAQs and program visit sections", () => {
    for (const d of [fr, es]) {
      FAQS.forEach((_, i) => expect(d.contactPage.faqs[String(i)] !== undefined).toBe(true));
      for (const p of CLINICAL_PROGRAMS) expect(d.visit.programs[p.path] !== undefined).toBe(true);
    }
  });
});

describe("about page overlays cover every English item", async () => {
  const d = await import("@/components/site/about/data");
  test("lists in data.ts", () => {
    for (const m of [fr, es]) {
      const a = m.aboutPage;
      d.HERO_KPIS.forEach((_, i) => expect(a.hero.kpis[i] !== undefined).toBe(true));
      for (const j of d.JOURNEY) expect(a.journey.items[j.year] !== undefined).toBe(true);
      for (const b of d.BENTO) expect(a.bento.items[b.key] !== undefined).toBe(true);
      for (const s of d.STEPS) expect(a.steps.items[s.n] !== undefined).toBe(true);
      d.EXPERTISE.forEach((_, i) => expect(a.expertise.items[i] !== undefined).toBe(true));
      d.MAP_STATS.forEach((_, i) => expect(a.where.stats[i] !== undefined).toBe(true));
      d.INDUSTRIES.forEach((_, i) => expect(a.industries.items[i] !== undefined).toBe(true));
      d.WHY.forEach((_, i) => expect(a.why.items[i] !== undefined).toBe(true));
      d.CERTS.forEach((_, i) => expect(a.certs.items[i] !== undefined).toBe(true));
      d.METRICS.forEach((_, i) => expect(a.numbers.items[i] !== undefined).toBe(true));
      d.TRUST.forEach((_, i) => expect(a.cta.trust[i] !== undefined).toBe(true));
    }
  });
  test("leadership team", () => {
    const ids = ["walid", "khalid-s", "anwar", "issam", "yazan", "naser", "mohammad", "khalid-n", "omar", "ibrahim"];
    for (const m of [fr, es]) {
      for (const id of ids) expect(m.aboutPage.leadership.leaders[id]?.focus.length).toBe(3);
      for (const i of [0, 1, 2, 3]) expect(m.aboutPage.leadership.highlights[i] !== undefined).toBe(true);
    }
  });
});

// Services and After Sales keep their text as position-aligned lists in the
// message files; every language must have one entry per English item.
describe("services and after-sales lists line up in every language", () => {
  test("list lengths match English", async () => {
    const { en } = await import("./messages/en");
    const asData = await import("@/components/site/after-sales/data");
    const lengths = (m: typeof en) => {
      const s = m.servicesPage;
      const a = m.afterSalesPage;
      return [
        s.hero.slides.length, s.hero.kpis.length, s.how.steps.length, s.core.items.length,
        ...s.core.items.map((c) => c.bullets.length), s.equipment.names.length,
        s.equipment.services.length, s.why.items.length, s.form.serviceTypes.length,
        s.form.equipmentTypes.length, ...s.hero.slides.map((x) => x.highlights.length),
        a.journey.steps.length, a.gallery.names.length, a.parts.modules.length,
        a.faq.items.length, a.faq.cats.length, a.center.reasons.length, a.center.channels.length,
        a.remote.status.length, a.remote.features.length, a.engineering.features.length,
        a.engineering.badges.length, a.hero.tiles.length,
      ];
    };
    for (const m of [fr, es]) expect(lengths(m)).toEqual(lengths(en));
    const a = en.afterSalesPage;
    expect(a.journey.steps.length).toBe(asData.JOURNEY_ICONS.length);
    expect(a.gallery.names.length).toBe(asData.EQUIPMENT.length);
    expect(a.parts.modules.length).toBe(asData.PART_MODULES.length);
    expect(a.faq.items.length).toBe(asData.FAQS.length);
    expect(a.faq.cats.length).toBe(asData.FAQ_CATS.length);
    expect(a.remote.status.length).toBe(asData.LIVE_STATUS.length);
    expect(a.center.channels.length).toBe(asData.CONTACT_CHANNELS.length);
  });
});

// Turnkey keeps its text as position-aligned lists next to data.ts.
describe("turnkey lists line up with the page data in every language", () => {
  test("list lengths match", async () => {
    const { en } = await import("./messages/en");
    const d = await import("@/components/site/turnkey/data");
    const lengths = (m: typeof en) => {
      const t = m.turnkeyPage;
      return [
        t.hero.stats.length, t.departments.names.length, t.journey.phases.length,
        t.inside.components.length, ...t.inside.components.map((c) => c.features.length),
        t.projects.items.length, t.presence.stats.length, t.presence.features.length,
        t.support.items.length, t.faq.items.length, t.cta.points.length,
      ];
    };
    for (const m of [fr, es]) expect(lengths(m)).toEqual(lengths(en));
    const t = en.turnkeyPage;
    expect(t.departments.names.length).toBe(d.DEPARTMENTS.length);
    expect(t.journey.phases.length).toBe(d.PHASES.length);
    expect(t.inside.components.length).toBe(d.COMPONENTS.length);
    expect(t.projects.items.length).toBe(d.PROJECTS.length);
    expect(t.support.items.length).toBe(d.SUPPORT.length);
    // every map equipment label has a French and Spanish name
    const labels = new Set(d.REGIONS.flatMap((r) => r.equipment.map((e) => e.label)));
    for (const m of [fr, es]) for (const l of labels) expect(Boolean(m.turnkeyPage.presence.equipment[l])).toBe(true);
  });
});

