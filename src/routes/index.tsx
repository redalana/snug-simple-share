import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { BrandsMarquee } from "@/components/site/BrandsMarquee";
import { Solutions } from "@/components/site/Solutions";
import { ProductCategories } from "@/components/site/ProductCategories";
import { WhyAbuFarha } from "@/components/site/WhyAbuFarha";
import { Projects } from "@/components/site/Projects";
import { ExperienceAbuFarha } from "@/components/site/ExperienceAbuFarha";
import { GlobalPresence } from "@/components/site/GlobalPresence";
import { Process } from "@/components/site/Process";
import { OurPeople } from "@/components/site/OurPeople";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";

import { ReadinessTeaser } from "@/components/site/ReadinessTeaser";
import { FinalCTA } from "@/components/site/FinalCTA";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { SITE_URL, OG_IMAGES } from "@/lib/seo";
import { COPY } from "@/config/companyFacts";
import { MESSAGES, localizePath } from "@/lib/i18n";
import { OG_LOCALE, translatedPageLinks, translatedPageRobots } from "@/lib/i18n/seo";

const HOME_DESC = COPY.metaDescription;

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const locale = match.context.locale;
    const m = MESSAGES[locale];
    const title = m.seo.homeTitle;
    const desc = m.seo.homeDescription || HOME_DESC;
    const url = SITE_URL + localizePath("/", locale);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:locale", content: OG_LOCALE[locale] },
        { property: "og:image", content: OG_IMAGES.home },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: OG_IMAGES.home },
        ...translatedPageRobots(locale),
      ],
      links: [
        ...translatedPageLinks("/", locale),
        // LCP preload ��� hero image is the largest contentful paint element.
        {
          rel: "preload",
          as: "image",
          href: OG_IMAGES.home,
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Who are we? */}
        <Hero />
        {/* Which manufacturers do we represent? */}
        <BrandsMarquee />
        {/* What technologies do we supply? */}
        <Solutions />
        {/* Which product categories do we offer? */}
        <ProductCategories />
        {/* Why do hospitals choose AbuFarha? */}

        <WhyAbuFarha />
        {/* Featured case studies */}
        <Projects />
        {/* Clinical solutions preview — comprehensive stroke programs */}
        <ExperienceAbuFarha />
        {/* Where do we operate? */}
        <GlobalPresence />
        {/* How do we work? */}
        <Process />
        {/* Who delivers the work? */}
        <OurPeople />
        <NewsletterSignup />

        {/* Is your hospital ready for advanced medical technology? */}
        <ReadinessTeaser />
        {/* How can customers start working with us? */}
        <FinalCTA />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
