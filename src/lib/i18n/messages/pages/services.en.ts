/**
 * Services page text. Lists are aligned by position with the icon/image
 * arrays in src/components/site/ServicesPage.tsx. Form option labels are
 * shown translated, but the submitted values stay the English ones there.
 */
type TitleDesc = { title: string; desc: string };

export const servicesEn = {
  seoTitle: "Medical Equipment Services | AbuFarha Medical Supplies",
  seoDescription:
    "OEM-standard installation, preventive & corrective maintenance, calibration, upgrades and 24/7 support for imaging, cath lab, ultrasound and patient monitoring systems across the Middle East, Africa and Central Asia.",
  hero: {
    aria: "AbuFarha healthcare engineering services",
    prev: "Previous slide",
    next: "Next slide",
    goTo: (n: number) => `Go to slide ${n}`,
    kpis: [
      { value: "Since 1999", label: "Engineering Healthcare" },
      { value: "30+", label: "Healthcare Projects" },
      { value: "10+", label: "Countries Served" },
      { value: "24/7", label: "Technical Support" },
    ],
    /** title is shown as line1 / line2 (red) — line1 may contain "\n". */
    slides: [
      {
        eyebrow: "Our Services",
        line1: "Complete Healthcare\nEngineering Services.",
        line2: "From Planning to Lifetime Support.",
        desc: "End-to-end delivery for imaging, cath lab and critical care systems — planning, installation, calibration and long-term uptime, all under one accountable partner.",
        cta: "Explore All Services",
        highlights: ["Installation & Commissioning", "Clinical Training", "Preventive Maintenance", "Spare Parts & Support"],
      },
      {
        eyebrow: "Clinical Enablement",
        line1: "Clinical Training &",
        line2: "Application Support.",
        desc: "Application specialists train your radiologists, technologists and biomedical teams on real protocols — turning advanced equipment into confident daily practice.",
        cta: "Request Training Program",
        highlights: ["User Operation Training", "Protocol Optimization", "Safety & Compliance", "Refresher Sessions"],
      },
      {
        eyebrow: "Preventive Maintenance",
        line1: "Predictable Uptime.",
        line2: "Preventive Maintenance.",
        desc: "Scheduled inspection, calibration and performance verification aligned with OEM standards — protecting image quality, patient safety and the lifespan of every system.",
        cta: "Book a Maintenance Plan",
        highlights: ["Routine Inspections", "OEM-Standard Calibration", "Safety Testing", "Compliance Reports"],
      },
      {
        eyebrow: "Technical Support",
        line1: "24/7 Technical Support",
        line2: "& On-Site Response.",
        desc: "A dedicated service desk, remote diagnostics and priority on-site response �� minimizing downtime for every critical system in your department.",
        cta: "Talk to Support Now",
        highlights: ["24/7 Service Desk", "Remote Diagnostics", "On-Site Response", "Corrective Maintenance"],
      },
      {
        eyebrow: "Long-Term Partnership",
        line1: "A Lifetime",
        line2: "Engineering Partnership.",
        desc: "From day-one commissioning to year-ten upgrades — spare parts availability, technology refresh and continuous training that keep your investment performing for its full lifecycle.",
        cta: "Become a Partner",
        highlights: ["Lifetime Support", "OEM Spare Parts", "Upgrades & Refresh", "Trusted Partner"],
      },
    ],
  },
  how: {
    title: "How We Support You",
    steps: [
      { title: "Consultation", desc: "We understand your needs and recommend the right solution." },
      { title: "Planning", desc: "We design a tailored plan with the best technology and workflow." },
      { title: "Installation", desc: "Our engineers install and configure the system with precision." },
      { title: "Training", desc: "We train your team for safe, efficient and confident operation." },
      { title: "Maintenance", desc: "Preventive and corrective maintenance to ensure peak performance." },
      { title: "Lifetime Support", desc: "We stand by you with 24/7 support and long-term partnership." },
    ] as TitleDesc[],
  },
  core: {
    title: "Our Core Services",
    learnMore: "Learn More",
    items: [
      {
        title: "Installation & Commissioning",
        desc: "Professional installation, configuration, calibration and testing according to OEM standards.",
        bullets: ["Site preparation review", "System installation", "Calibration & testing", "Acceptance testing", "Clinical handover"],
      },
      {
        title: "Preventive Maintenance",
        desc: "Scheduled maintenance keeps your equipment reliable and extends its lifespan.",
        bullets: ["Routine inspections", "Performance check", "Calibration", "Safety tests", "Reports & tracking"],
      },
      {
        title: "Clinical Training",
        desc: "On-site and remote training for doctors, technologists and biomedical engineers.",
        bullets: ["User operation training", "Protocol optimization", "Image quality", "Safety & compliance", "Refresher programs"],
      },
      {
        title: "Spare Parts Supply",
        desc: "Genuine OEM and premium compatible parts with fast regional delivery.",
        bullets: ["Genuine OEM parts", "Factory refurbished parts", "Wide inventory", "Fast delivery"],
      },
      {
        title: "Technical Support",
        desc: "Expert support whenever you need it to minimize downtime.",
        bullets: ["Remote diagnosis", "On-site support", "Troubleshooting", "Software support", "Priority response"],
      },
      {
        title: "Remote Diagnostics",
        desc: "We remotely monitor your systems to detect issues early and prevent failures.",
        bullets: ["System health monitoring", "Error code analysis", "Performance trends", "Predictive alerts", "Software updates"],
      },
    ],
  },
  equipment: {
    title: "Equipment We Support",
    learnDetails: "Learn Details",
    names: ["MRI Systems", "CT Scanners", "Cath Lab Systems", "PET/CT Systems", "X-Ray & Fluoroscopy", "Ultrasound Systems"],
    services: ["Installation", "Calibration", "Maintenance", "Software Updates", "Clinical Training"],
  },
  why: {
    title1: "Why Hospitals",
    title2: "Choose AbuFarha",
    items: [
      { title: "Trained Engineers", desc: "Our biomedical engineers are trained on the platforms they support, with years of field experience." },
      { title: "OEM Standards", desc: "We follow manufacturer guidelines and use approved procedures and tools." },
      { title: "Fast Response", desc: "Quick turnaround time with 24/7 support to minimize downtime." },
      { title: "Regional Coverage", desc: "Strong presence across Africa & the Middle East with local support teams." },
    ] as TitleDesc[],
  },
  coverage: {
    title: "Our Coverage",
    lead: "Supporting healthcare across Africa & the Middle East.",
    countries: "Countries",
    projects: "Projects",
    support: "Support",
    mapAria: (n: number) => `Coverage map — ${n} supported countries`,
    presence: "Our Presence",
    partners: "Partner Network",
  },
  form: {
    title: "Request a Service",
    lead: "Tell us about your needs and our team will get back to you.",
    doneTitle: "Request received",
    doneBody: "Your request has been saved and our service team will contact you.",
    fullName: "Full Name",
    facility: "Hospital / Facility",
    email: "Email Address",
    phone: "Phone Number",
    country: "Country",
    selectCountry: "Select Country",
    serviceType: "Service Type",
    selectService: "Select Service",
    equipmentType: "Equipment Type",
    selectEquipment: "Select Equipment",
    serial: "Equipment Serial Number",
    visitDate: "Preferred Visit Date",
    description: "Problem Description",
    descriptionPh: "Please describe the issue or service you need...",
    photosA: "Have photos of the issue? Online photo upload isn't available yet — please",
    photosLink: "send them on WhatsApp",
    photosB: "after submitting.",
    consentA: "I agree that AbuFarha Medical may store my details and contact me about this request, as described in the",
    privacy: "Privacy Policy",
    submit: "Submit Request",
    submitting: "Submitting…",
    phoneInvalid: "Please enter a valid phone number.",
    /** Labels for the English option values, same order. */
    serviceTypes: ["Installation & Commissioning", "Preventive Maintenance", "Corrective Maintenance", "Clinical Training", "Remote Diagnostics", "Spare Parts Supply"],
    equipmentTypes: ["MRI", "CT Scanner", "Cath Lab", "PET/CT", "X-Ray / Fluoroscopy", "Ultrasound", "Patient Monitor", "Other"],
  },
  emergency: {
    imgAlt: "AbuFarha service engineer",
    title1: "Need Immediate Support?",
    title2: "We're Available 24/7",
    lead: "Our engineers are ready to help you anytime, anywhere.",
    call: "Call Us",
    whatsapp: "WhatsApp",
    chat: "Chat with our team",
    email: "Email Us",
  },
};
