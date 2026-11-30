import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ContactPage } from "@/components/site/ContactPage";
import { SITE_URL, OG_IMAGES } from "@/lib/seo";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const t = MESSAGES[locale].contactPage;
    return {
      meta: [
        { title: t.seoTitle },
        { name: "description", content: t.seoDescription },
        { property: "og:title", content: t.ogTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: SITE_URL + localizePath("/contact", locale) },
        { property: "og:locale", content: OG_LOCALE[locale] },
        { property: "og:image", content: OG_IMAGES.contact },
        { name: "twitter:image", content: OG_IMAGES.contact },
        { name: "twitter:card", content: "summary_large_image" },
        ...translatedPageRobots(locale),
      ],
      links: translatedPageLinks("/contact", locale),
    };
  },
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        <ContactPage />
      </main>
      <Footer />
    </div>
  );
}
