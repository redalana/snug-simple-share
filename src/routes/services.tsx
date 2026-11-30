import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ServicesPage } from "@/components/site/ServicesPage";
import { SITE_URL, OG_IMAGES, safeJsonLd } from "@/lib/seo";
import { serviceJsonLd, itemListJsonLd } from "@/config/companyFacts";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

const SERVICES = [
  {
    name: "Medical Equipment Installation & Commissioning",
    description:
      "OEM-standard installation, site acceptance testing and commissioning for imaging, cath lab, ultrasound and patient monitoring systems.",
    serviceType: "Installation",
  },
  {
    name: "Preventive & Corrective Maintenance",
    description:
      "Scheduled preventive maintenance and rapid corrective service to keep critical medical equipment operating to manufacturer specification.",
    serviceType: "Maintenance",
  },
  {
    name: "Calibration & Performance Verification",
    description: "OEM-aligned calibration and QA testing for imaging and diagnostic equipment.",
    serviceType: "Calibration",
  },
  {
    name: "Clinical & Biomedical Training",
    description:
      "Structured clinical and technical training programs for radiographers, biomedical engineers and clinicians.",
    serviceType: "Training",
  },
  {
    name: "24/7 Technical Support",
    description:
      "Round-the-clock technical support, remote diagnostics and spare-parts logistics across Africa and the Middle East.",
    serviceType: "Support",
  },
];

export const Route = createFileRoute("/services")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const t = MESSAGES[locale].servicesPage;
    return {
    meta: [
      { title: t.seoTitle },
      { name: "description", content: t.seoDescription },
      { property: "og:title", content: t.seoTitle },
      { property: "og:description", content: t.seoDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGES.services },
      { name: "twitter:image", content: OG_IMAGES.services },
      { property: "og:url", content: SITE_URL + localizePath("/services", locale) },
      { property: "og:locale", content: OG_LOCALE[locale] },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t.seoTitle },
      { name: "twitter:description", content: t.seoDescription },
      ...translatedPageRobots(locale),
    ],
    links: translatedPageLinks("/services", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: safeJsonLd(
          itemListJsonLd(
            SERVICES.map((s) => ({ name: s.name, url: SITE_URL + "/services" })),
            "AbuFarha Medical Services",
          ),
        ),
      },
      ...SERVICES.map((s) => ({
        type: "application/ld+json",
        children: safeJsonLd(serviceJsonLd({ ...s, url: SITE_URL + "/services" })),
      })),
    ],
    };
  },
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="pt-[var(--header-h)]">
        <ServicesPage />
      </main>
      <Footer />
    </div>
  );
}
