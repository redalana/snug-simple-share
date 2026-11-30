import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AfterSalesPage } from "@/components/site/AfterSalesPage";
import { SITE_URL, OG_IMAGES } from "@/lib/seo";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

export const Route = createFileRoute("/after-sales")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const t = MESSAGES[locale].afterSalesPage;
    return {
      meta: [
        { title: t.seoTitle },
        { name: "description", content: t.seoDescription },
        { property: "og:title", content: t.seoTitle },
        { property: "og:description", content: t.seoDescription },
        { property: "og:type", content: "website" },
        { property: "og:image", content: OG_IMAGES.afterSales },
        { name: "twitter:image", content: OG_IMAGES.afterSales },
        { property: "og:url", content: SITE_URL + localizePath("/after-sales", locale) },
        { property: "og:locale", content: OG_LOCALE[locale] },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: t.seoTitle },
        { name: "twitter:description", content: t.seoDescription },
        ...translatedPageRobots(locale),
      ],
      links: translatedPageLinks("/after-sales", locale),
    };
  },
  component: AfterSalesRoute,
});

function AfterSalesRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="pt-[var(--header-h)]">
        <AfterSalesPage />
      </main>
      <Footer />
    </div>
  );
}
