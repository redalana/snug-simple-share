import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Mail } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { z } from "zod";
import { MESSAGES, useT } from "@/lib/i18n";

const search = z.object({
  source: z.enum(["contact", "quote", "demo", "newsletter"]).optional(),
});

export const Route = createFileRoute("/thank-you")({
  validateSearch: search,
  head: ({ match }) => {
    const t = MESSAGES[match.context.locale].thankYou;
    return {
      meta: [
        { title: t.seoTitle },
        { name: "description", content: t.seoDescription },
        { name: "robots", content: "noindex, follow" },
      ],
    };
  },
  component: ThankYouPage,
});

function ThankYouPage() {
  const { source } = Route.useSearch();
  const t = useT().thankYou;
  const c = t.sources[source ?? "contact"];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <div className="rounded-3xl border border-border bg-card p-8 text-center sm:p-14">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            {c.title}
          </h1>
          <p className="mt-3 text-base text-muted-foreground">{c.body}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-secondary/40 p-4 text-left">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Clock className="h-4 w-4" /> {t.responseTime}
              </div>
              <div className="mt-1 text-sm font-semibold text-foreground">{c.eta}</div>
            </div>
            <div className="rounded-2xl border border-border bg-secondary/40 p-4 text-left">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Mail className="h-4 w-4" /> {t.nextStep}
              </div>
              <div className="mt-1 text-sm font-semibold text-foreground">
                {t.checkInbox}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-dark"
            >
              {t.backHome}
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary"
            >
              {t.browseProducts} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary"
            >
              {t.continueBrowsing}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
