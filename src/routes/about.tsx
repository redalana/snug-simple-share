import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AboutPage } from "@/components/site/AboutPage";
import { SITE_URL, OG_IMAGES, safeJsonLd } from "@/lib/seo";
import { FOUNDER_JSONLD } from "@/config/companyFacts";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

export const Route = createFileRoute("/about")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const t = MESSAGES[locale].aboutPage;
    return {
      meta: [
        { title: t.seoTitle },
        { name: "description", content: t.seoDescription },
        { property: "og:title", content: t.seoTitle },
        { property: "og:description", content: t.seoDescription },
        { property: "og:type", content: "website" },
        { property: "og:image", content: OG_IMAGES.about },
        { name: "twitter:image", content: OG_IMAGES.about },
        { property: "og:url", content: SITE_URL + localizePath("/about", locale) },
        { property: "og:locale", content: OG_LOCALE[locale] },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: t.seoTitle },
        { name: "twitter:description", content: t.seoDescription },
        ...translatedPageRobots(locale),
      ],
      links: translatedPageLinks("/about", locale),
      scripts: [{ type: "application/ld+json", children: safeJsonLd(FOUNDER_JSONLD) }],
    };
  },
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="pt-[var(--header-h)]">
        <AboutPage />
      </main>
      <Footer />
    </div>
  );
}
