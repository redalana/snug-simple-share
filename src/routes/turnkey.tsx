import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { TurnkeyPage } from "@/components/site/TurnkeyPage";
import { SITE_URL, OG_IMAGES, safeJsonLd } from "@/lib/seo";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

export const Route = createFileRoute("/turnkey")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const t = MESSAGES[locale].turnkeyPage;
    const TITLE = t.seoTitle;
    const DESC = t.seoDescription;
    const URL = SITE_URL + localizePath("/turnkey", locale);
    return {
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGES.turnkey },
      { name: "twitter:image", content: OG_IMAGES.turnkey },
      { property: "og:url", content: URL },
      { property: "og:locale", content: OG_LOCALE[locale] },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      ...translatedPageRobots(locale),
    ],
    links: translatedPageLinks("/turnkey", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: safeJsonLd({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: TITLE,
              description: DESC,
              url: URL,
              inLanguage: locale,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: MESSAGES[locale].nav.home, item: SITE_URL + localizePath("/", locale) },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: t.breadcrumb,
                  item: URL,
                },
              ],
            },
            {
              "@type": "Organization",
              name: "AbuFarha Medical Supplies",
              url: SITE_URL + "/",
              areaServed: [
                "Jordan",
                "Yemen",
                "Syria",
                "Iraq",
                "Libya",
                "Somaliland",
                "Somalia",
                "Egypt",
                "Uzbekistan",
                "Bangladesh",
              ],
            },
          ],
        }),
      },
    ],
    };
  },
  component: TurnkeyRoute,
});

function TurnkeyRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="pt-[var(--header-h)]">
        <TurnkeyPage />
      </main>
      <Footer />
    </div>
  );
}
