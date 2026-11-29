import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/site/NotFoundPage";
import { MESSAGES, localeFromPath } from "@/lib/i18n";

/**
 * Catch-all route for unmatched URLs.
 *
 * Its only job is SEO correctness: the root `notFoundComponent` has no
 * route-level `head()`, so unmatched URLs were server-rendered with the
 * homepage title/description and no `noindex`. This route owns the 404
 * metadata in the initial HTML response, and throwing `notFound()` from the
 * loader keeps the HTTP 404 status code intact.
 */
const notFoundHead = ({ match }: { match: { context: { locale?: string } } }) => {
  const t = MESSAGES[localeFromPath(`/${match.context.locale ?? "en"}`)].notFound;
  return {
    meta: [
      { title: t.metaTitle },
      { name: "description", content: t.metaDescription },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: t.metaTitle },
      { property: "og:description", content: t.metaDescription },
    ],
  };
};

export const Route = createFileRoute("/$")({
  loader: () => {
    throw notFound();
  },
  head: notFoundHead,
  component: NotFoundPage,
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
});
