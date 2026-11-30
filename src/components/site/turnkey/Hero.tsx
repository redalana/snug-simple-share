import { motion } from "framer-motion";
import { ArrowRight, Play, Building2, Globe, Headphones, ShieldCheck } from "lucide-react";
import { turnkeyHero } from "./data";
import { useLocalizeHref, useT } from "@/lib/i18n";

const STAT_ICONS = [Building2, Globe, null, Headphones] as const;

export function Hero() {
  const t = useT().turnkeyPage.hero;
  const lh = useLocalizeHref();
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-6 pt-14 pb-14 sm:pt-20 sm:pb-16 lg:min-h-[calc(460*var(--desktop-px-unit))] lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:px-10 lg:pt-20 lg:pb-16">
        {/* LEFT */}
        <div className="flex flex-col justify-center">
          <p className="text-[calc(11*var(--desktop-px-unit))] font-bold uppercase tracking-[0.28em] text-primary">
            {t.eyebrow}
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-5 font-display text-[2.375rem] font-extrabold leading-[1.02] tracking-tight text-foreground sm:text-[calc(54*var(--desktop-px-unit))] lg:text-[calc(56*var(--desktop-px-unit))]"
          >
            {t.line1}
            <br />
            {t.line2}
            <br />
            <span className="text-primary">{t.line3}</span>
          </motion.h1>
          <p className="mt-6 max-w-lg text-[calc(15*var(--desktop-px-unit))] leading-[1.7] text-muted-foreground">
            {t.desc}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={lh("/contact")}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-[0_20px_40px_-18px_rgba(225,29,46,0.7)] transition-transform hover:-translate-y-0.5 sm:py-3.5"
            >
              {t.start} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#journey"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground sm:py-3.5"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary">
                <Play className="h-3 w-3 fill-current" />
              </span>
              {t.watch}
            </a>
          </div>

          {/* STATS */}
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {t.stats.map((st, i) => ({ ...st, icon: STAT_ICONS[i] ?? null })).map((s, i) => (
              <div key={i} className="flex flex-col">
                {s.icon ? (
                  <s.icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                ) : (
                  <span className="text-[calc(10*var(--desktop-px-unit))] font-bold uppercase tracking-[0.2em] text-primary">
                    {s.small}
                  </span>
                )}
                <div className="mt-2 font-display text-2xl font-extrabold text-foreground">
                  {s.value}
                </div>
                <div className="mt-1 text-[calc(11*var(--desktop-px-unit))] leading-tight text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-100 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
          >
            <img
              src={turnkeyHero}
              alt={t.imageAlt}
              className="h-full w-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </motion.div>

          {/* Floating info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-6 right-6 w-[calc(280*var(--desktop-px-unit))] rounded-2xl bg-white p-5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
          >
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <div className="font-display text-[calc(15*var(--desktop-px-unit))] font-bold text-foreground">
                  {t.cardTitle}
                </div>
                <p className="mt-1 text-[calc(12*var(--desktop-px-unit))] leading-snug text-muted-foreground">
                  {t.cardCopy}
                </p>
                <a
                  href="#journey"
                  className="mt-2 inline-flex items-center gap-1 text-[calc(12*var(--desktop-px-unit))] font-bold text-primary"
                >
                  {t.cardLink} <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
