import { Link } from "@tanstack/react-router";
import { Eyebrow } from "../Eyebrow";
import {
  HERO_SECTION,
  HERO_GRID,
  HERO_COLS,
  HERO_COPY_COL,
  HERO_TITLE,
  HERO_LEAD,
  HERO_CTA_ROW,
  HERO_BTN_PRIMARY,
  HERO_BTN_GHOST,
  HERO_CARD_GRID,
  HERO_CARD,
  HERO_SIDE_COL,
  HERO_MEDIA_FRAME,
  HERO_MEDIA_IMG,
  HeroBackdrop,
} from "../hero/heroShell";
import { useT } from "@/lib/i18n";
import { HERO_KPIS, heroImg, engImg } from "./data";

export function Hero() {
  const t = useT().aboutPage.hero;
  return (
    <section className={HERO_SECTION}>
      <HeroBackdrop src={heroImg} priority />
      <div className={`${HERO_GRID} ${HERO_COLS}`}>
        <div className={HERO_COPY_COL}>
          <Eyebrow tone="light" index="01">
            {t.eyebrow}
          </Eyebrow>
          <h1 className={HERO_TITLE}>
            <span className="inline-block">{t.title1}</span>
            <br />
            <span className="inline-block">{t.title2}</span>
            <br />
            <span className="inline-block text-primary">
              {t.title3}
            </span>
          </h1>
          <p className={HERO_LEAD}>
            {t.lead}
          </p>

          <div className={HERO_CTA_ROW}>
            <Link
              to="/contact"
              className={HERO_BTN_PRIMARY}
            >
              {t.ctaEngineer}
            </Link>
            <Link
              to="/contact"
              className={HERO_BTN_GHOST}
            >
              {t.ctaConsult}
            </Link>
          </div>

          {/* KPI cards */}
          <div className={HERO_CARD_GRID}>
            {HERO_KPIS.map(({ icon: Icon, value: enValue, label: enLabel }, i) => {
              const value = t.kpis[i]?.value ?? enValue;
              const label = t.kpis[i]?.label ?? enLabel;
              return (
              <div
                key={enLabel}
                className={HERO_CARD}
              >
                <Icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.6} />
                <div className="mt-3 min-w-0 font-display text-[calc(17*var(--desktop-px-unit))] font-extrabold leading-[1.15] break-words text-white">
                  {value}
                </div>
                <div className="mt-1.5 min-w-0 text-[calc(11*var(--desktop-px-unit))] font-semibold uppercase leading-tight tracking-wider break-words text-white/55">
                  {label}
                </div>
              </div>
            );
            })}
          </div>
        </div>

        <div className={`${HERO_SIDE_COL} hidden lg:block`}>
          <div className="absolute -inset-6 rounded-[calc(36*var(--desktop-px-unit))] bg-primary/20 blur-3xl" />
          <div className={HERO_MEDIA_FRAME}>
            <img
              src={engImg}
              alt={t.imgAlt}
              className={HERO_MEDIA_IMG}
              width={900}
              height={563}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
