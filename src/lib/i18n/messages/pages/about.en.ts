/**
 * About page text. The section copy lives here; the item lists stay in
 * src/components/site/about/data.ts (and Leadership.tsx) and are translated
 * by the overlays below, which are empty in English.
 */
type TitleDesc = { title: string; desc: string };

export const aboutEn = {
  seoTitle: "About AbuFarha | Medical Equipment Engineering Since 1999",
  seoDescription:
    "AbuFarha delivers medical imaging, biomedical engineering, installation, commissioning, clinical training and long-term support across Africa and the Middle East since 1999.",
  hero: {
    eyebrow: "About Us",
    title1: "Engineering Healthcare",
    title2: "Since 1999.",
    title3: "Trusted Across Africa & The Middle East.",
    lead: "Supplying, installing, commissioning and supporting hospital medical equipment across Africa and the Middle East since 1999.",
    ctaEngineer: "Talk to an Engineer",
    ctaConsult: "Request Consultation",
    imgAlt: "Engineer working on a Cath Lab system",
    /** Keyed by position in HERO_KPIS. */
    kpis: {} as Record<string, { value: string; label: string }>,
  },
  journey: {
    eyebrow: "Our Journey",
    title: "25 years of engineering healthcare progress.",
    lead: "From a single engineering office to a regional medical-technology partner trusted by leading hospitals across two continents.",
    /** Keyed by the English year label. */
    items: {} as Record<string, { year?: string; title: string; desc: string }>,
  },
  bento: {
    eyebrow: "What Makes AbuFarha Different",
    title: "An engineering company inside a medical distributor.",
    core: "Our Core",
    /** Keyed by BENTO key. */
    items: {} as Record<string, TitleDesc>,
  },
  steps: {
    eyebrow: "How We Work",
    title: "A seven-step engineering process.",
    /** Keyed by step number ("01"…). */
    items: {} as Record<string, TitleDesc>,
  },
  expertise: {
    imgAlt: "AbuFarha engineering team",
    badge: "Engineering Excellence",
    imgTitle: "Deep expertise across every modality.",
    eyebrow: "Our Expertise",
    title: "Deep engineering across the full equipment lifecycle.",
    lead: "Nine disciplines, one integrated team — from first clinical consultation to lifetime technical support.",
    /** Keyed by position in EXPERTISE. */
    items: {} as Record<string, TitleDesc>,
  },
  where: {
    eyebrow: "Where We Work",
    title: "Supporting healthcare across Africa & the Middle East.",
    lead: "Local engineering teams, regional spare-parts stock and 24/7 remote support ��� always close to where you operate.",
    presence: "Our Presence",
    footprint: "Regional footprint",
    body: "Permanent engineering teams across MENA and Africa deliver installation, training and long-term support with regional spare-parts stock and rapid dispatch.",
    highlighting: "Highlighting",
    hq: "HQ",
    /** Keyed by position in MAP_STATS. */
    stats: {} as Record<string, { value?: string; label: string }>,
  },
  industries: {
    eyebrow: "Healthcare Facilities We Support",
    title: "Purpose-built for every clinical environment.",
    /** Keyed by position in INDUSTRIES. */
    items: {} as Record<string, TitleDesc>,
  },
  partners: {
    eyebrow: "Trusted Global Partners",
    title: "Authorized partnerships with the world's leading OEMs.",
    viewAll: "View All Brands",
  },
  leadership: {
    eyebrow: "Meet the People Behind AbuFarha Medical",
    title1: "Leadership that drives",
    title2: "healthcare innovation.",
    lead: "Behind every successful healthcare project is an experienced team dedicated to engineering excellence, medical technology and long-term customer partnerships across Africa and the Middle East.",
    resume: "Resume rotation",
    pause: "Pause rotation",
    paused: "Paused",
    auto: "Auto",
    years: "Years",
    countries: "Countries",
    projects: "Projects",
    expertise: "Areas of Expertise",
    portraitPending: (name: string) => `${name} — portrait pending`,
    envAlt: (role: string) => `Environment reflecting ${role}`,
    /** Keyed by leader id; names never change. */
    leaders: {} as Record<string, { role: string; bio: string; focus: string[] }>,
    /** Keyed by position in HIGHLIGHTS. */
    highlights: {} as Record<string, TitleDesc>,
  },
  why: {
    eyebrow: "Why Hospitals Trust AbuFarha",
    title: "Trust built on engineering, not marketing.",
    foundation: "Our Foundation",
    featureTitle: "Regional Experience Since 1999",
    proven: "Proven since 1999",
    /** Keyed by position in WHY. */
    items: {} as Record<string, TitleDesc>,
  },
  certs: {
    eyebrow: "Certifications & Standards",
    title: "Certified, audited and manufacturer-aligned.",
    /** Keyed by position in CERTS. */
    items: {} as Record<string, { title: string; sub: string; desc: string }>,
  },
  numbers: {
    eyebrow: "By the Numbers",
    title: "Engineering by the numbers.",
    lead: "Measurable proof of the engineering discipline behind every AbuFarha installation.",
    /** Keyed by position in METRICS. */
    items: {} as Record<string, { label: string; sub: string }>,
  },
  cta: {
    eyebrow: "Let's Talk",
    title: "Let's Build Better Healthcare",
    titleAccent: "Together.",
    body: "We don't just sell equipment — we become your long-term healthcare engineering partner. From planning and installation to clinical training and lifetime technical support, AbuFarha stays with your hospital every step of the way.",
    ctaEngineer: "Talk to an Engineer",
    ctaConsult: "Request Consultation",
    /** Keyed by position in TRUST. */
    trust: {} as Record<string, TitleDesc>,
  },
};
