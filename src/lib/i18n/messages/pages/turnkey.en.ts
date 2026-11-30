/**
 * Turnkey page text. Lists are aligned by position with the icon/image
 * arrays in src/components/site/turnkey/data.ts. Map labels (countries,
 * equipment) are keyed by the English value used in that data file.
 */
export const turnkeyEn = {
  seoTitle: "Turnkey Medical Department Solutions | AbuFarha Medical Supplies",
  seoDescription:
    "AbuFarha delivers complete medical technology solutions for clinical departments — planning, equipment supply, installation, commissioning, clinical training and long-term support across the Middle East, Africa and Central Asia.",
  breadcrumb: "Turnkey",
  hero: {
    eyebrow: "Turnkey Solutions",
    line1: "Complete Clinical",
    line2: "Departments.",
    line3: "Ready for Life.",
    desc: "From planning and engineering to installation and training, we deliver fully integrated medical departments that perform today and for years to come.",
    start: "Start Your Project",
    watch: "Watch the Process",
    imageAlt: "Clinical department",
    stats: [
      { value: "30+", label: "Major Projects" },
      { value: "10+", label: "Countries" },
      { value: "1999", label: "Delivering Excellence", small: "Since" },
      { value: "24/7", label: "Support" },
    ] as { value: string; label: string; small?: string }[],
    cardTitle: "Turnkey. Total Care.",
    cardCopy: "One partner for every step. One standard of excellence.",
    cardLink: "Explore Our Process",
  },
  departments: {
    eyebrow: "Explore Departments",
    line1: "Choose your",
    line2: "clinical environment",
    names: ["Cath Lab", "MRI Center", "CT Department", "Hybrid OR", "ICU", "PET/CT", "More"],
  },
  journey: {
    eyebrow: "The Turnkey Journey",
    line1: "From Vision",
    line2: "To Performance",
    desc: "Our proven process ensures every department is delivered on time, on budget, and to the highest clinical standards.",
    viewAll: "View All Phases",
    phasesAria: "Turnkey phases",
    phases: [
      { title: "Planning", copy: "Needs assessment and feasibility studies." },
      { title: "Engineering", copy: "Detailed design and technical planning." },
      { title: "Procurement", copy: "Global sourcing with quality assurance." },
      { title: "Installation", copy: "Professional installation and integration." },
      { title: "Testing", copy: "Rigorous testing and safety verification." },
      { title: "Training", copy: "Clinical & technical training for your team." },
      { title: "Go Live", copy: "Commissioning and continuous support." },
    ],
  },
  inside: {
    eyebrow: "Inside the Department",
    line1: "Engineered for",
    line2: "Precision. Built for",
    line3: "Performance.",
    desc: "Every component is carefully selected and integrated to deliver exceptional clinical outcomes.",
    imageAlt: "Department anatomy",
    hotspot: (n: number) => `Hotspot ${n}`,
    components: [
      {
        label: "Imaging System",
        title: "Advanced Imaging System",
        copy: "High-resolution imaging with low dose technology for precise diagnosis and intervention.",
        features: ["Biplane / Single Plane", "High Resolution", "Low Dose", "Advanced Software"],
      },
      {
        label: "Patient Table",
        title: "Patient Table",
        copy: "Motorized carbon-fiber table for interventional workflows.",
        features: ["Floating Tabletop", "High Weight Capacity", "Radiolucent", "Precision Motion"],
      },
      {
        label: "Injector System",
        title: "Contrast Injector",
        copy: "Precision contrast injection with integrated protocols.",
        features: ["Dual Head", "Pressure Monitoring", "Preset Protocols", "EMR Integration"],
      },
      {
        label: "Monitors",
        title: "Clinical Monitors",
        copy: "Multi-parameter monitoring for continuous patient safety.",
        features: ["Hemodynamic", "ECG & SpO2", "Central Station", "Alarm Intelligence"],
      },
      {
        label: "Workstation",
        title: "Reporting Workstation",
        copy: "Post-processing workstation for review and reporting.",
        features: ["3D Reconstruction", "Advanced Analytics", "PACS Ready", "Multi-user"],
      },
      {
        label: "Power & Protection",
        title: "Power & Radiation Protection",
        copy: "Redundant power and radiation shielding for staff safety.",
        features: ["UPS Protected", "Lead Shielding", "Isolated Ground", "Dosimetry"],
      },
    ],
  },
  projects: {
    eyebrow: "Proven Excellence",
    line1: "Projects That",
    line2: "Make a Difference",
    viewAll: "View All Projects",
    prev: "Previous",
    next: "Next",
    /** scope / tag per project, same order as PROJECTS in data.ts. */
    items: [
      { scope: "Cath Lab Department", tag: "Cath Lab" },
      { scope: "MRI Center", tag: "MRI" },
      { scope: "CT Department", tag: "CT" },
      { scope: "Hybrid OR", tag: "Hybrid OR" },
    ],
  },
  presence: {
    eyebrow: "Global Footprint",
    line1: "Delivering Excellence",
    line2: "Across Regions",
    descBefore: "We deliver ",
    descHighlight: "turnkey",
    descAfter:
      " medical departments, advanced imaging systems and biomedical engineering solutions across Africa, the Middle East and Central Asia.",
    /** value (+ "+" when plus) is shown as a counter; only approved company figures. */
    stats: [
      { value: 10, plus: true, label: "Countries" },
      { value: 30, plus: true, label: "Projects" },
      { value: 5, plus: false, label: "Biomedical Engineers" },
      { value: 25, plus: true, label: "Years of Experience" },
    ],
    explore: "Explore Global Projects",
    mapAria: "Map showing AbuFarha's operations across the Middle East, Africa and Central Asia",
    hubTagline: "Medical Equipment",
    viewProjects: "View Projects",
    /** Region notes keyed by the English region name. */
    notes: { Jordan: "Headquarters", Iraq: "Including Erbil" } as Record<string, string>,
    /** Equipment labels keyed by the English label in data.ts (empty in English). */
    equipment: {} as Record<string, string>,
    /** Country names not covered by the browser's own list (empty in English). */
    countryNames: {} as Record<string, string>,
    features: [
      { title: "Three Regions", copy: "Africa, Middle East & Central Asia" },
      { title: "Trusted Partner", copy: "Healthcare providers rely on us" },
      { title: "Proven Track Record", copy: "Projects delivered since 1999" },
      { title: "End-to-End Solutions", copy: "From concept to commissioning" },
      { title: "Long-Term Support", copy: "After-sales & technical support 24/7" },
    ],
  },
  support: {
    eyebrow: "Beyond Installation",
    line1: "Your Long-Term",
    line2: "Support Ecosystem",
    items: [
      { title: "Preventive Maintenance", copy: "Regular maintenance to ensure optimal performance." },
      { title: "24/7 Technical Support", copy: "Experienced engineers available around the clock." },
      { title: "Spare Parts Supply", copy: "Genuine parts with fast delivery worldwide." },
      { title: "Clinical Training", copy: "Ongoing training for clinical and technical teams." },
      { title: "Upgrades & Modernization", copy: "Technology upgrades to keep your systems future-ready." },
      { title: "Service Contracts", copy: "Flexible service contracts tailored to your needs." },
    ],
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    line1: "Everything You Need",
    line2: "To Know",
    imageAlt: "AbuFarha support engineer",
    items: [
      {
        q: "What is included in a turnkey solution?",
        a: "A turnkey solution covers everything from needs assessment, engineering and procurement, to installation, commissioning, staff training and ongoing after-sales support — delivered by a single partner.",
      },
      {
        q: "How long does a typical project take?",
        a: "Timelines depend on department scope and site readiness. Most single-department projects are delivered within 3 to 9 months from contract signature to go-live.",
      },
      {
        q: "Do you provide training for our staff?",
        a: "Yes. We provide structured clinical and biomedical training programs, on-site and remote, tailored to your team.",
      },
      {
        q: "What kind of after-sales support do you offer?",
        a: "Preventive maintenance, 24/7 technical support, genuine spare parts and flexible service contracts across the equipment lifecycle.",
      },
    ],
  },
  cta: {
    line1: "Ready to Equip Your",
    line2: "Next Department?",
    desc: "Let's discuss your project and create a solution that exceeds your expectations.",
    start: "Start Your Project",
    expert: "Talk to an Expert",
    points: ["Expert Engineering Team", "Global Supply Chain", "End-to-End Project Management"],
  },
};
