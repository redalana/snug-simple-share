import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { defaultCountries, parseCountry } from "react-international-phone";
import { geoService } from "@/lib/services/geoService";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  ClipboardList,
  Cpu,
  GraduationCap,
  Headphones,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  PenTool,
  Phone,
  Radar,
  Settings2,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "./Eyebrow";
import { Honeypot } from "./Honeypot";
import { submitLead } from "@/lib/leads.functions";
import { countryNameIn, leadFailureText, useLocale, useT as useMessages } from "@/lib/i18n";
import { STATS, statText, whatsappUrl, COMPANY, telHref } from "@/config/companyFacts";
import {
  HERO_SECTION,
  HERO_GRID,
  HERO_COLS,
  HERO_COPY_COL,
  HERO_TITLE,
  HERO_LEAD,
  HERO_CTA_ROW,
  HERO_BTN_PRIMARY,
  HERO_CARD_GRID,
  HERO_CARD,
  HERO_SIDE_COL,
} from "./hero/heroShell";

import { PhoneField } from "./PhoneField";
import { COUNTRIES as AFRICA_COUNTRIES, MAP_W, MAP_H } from "./africaMapData";
import { cn } from "@/lib/utils";

const SERVICE_COUNTRIES = defaultCountries
  .map(parseCountry)
  .sort((a, b) => a.name.localeCompare(b.name));

import heroImg from "@/assets/hero-cathlab.jpg";
import mriImg from "@/assets/sol-mri.jpg";
import ctImg from "@/assets/sol-ct.jpg";
import cathImg from "@/assets/beyond-cathlab.jpg";
import petImg from "@/assets/sol-petct.jpg";
import xrayImg from "@/assets/sol-xray.jpg";
import usImg from "@/assets/sol-ultrasound.jpg";
import warehouseImg from "@/assets/aftersales-warehouse.jpg";
import remoteImg from "@/assets/aftersales-remote.jpg";
import remoteEngineerImg from "@/assets/aftersales-remote-engineer.jpg";
import engineeringImg from "@/assets/aftersales-engineering.jpg";
import ctaImg from "@/assets/aftersales-cta.jpg";
import trainingImg from "@/assets/aftersales-hero.jpg";
import { ExploreRelatedKnowledge } from "@/components/site/knowledge/ExploreRelatedKnowledge";
import { SERVICE_ITEMS } from "@/lib/content";

/* ================================================================== */
/*  HERO                                                              */
/* ================================================================== */

const HERO_KPI_ICONS = [BadgeCheck, Users, MapPin, LifeBuoy];

/** Text for each slide lives in messages (servicesPage.hero.slides), same order. */
const HERO_SLIDES: { img: string; href: string; highlights: LucideIcon[] }[] = [
  { img: heroImg, href: "#request", highlights: [Wrench, GraduationCap, Settings2, Package] },
  { img: trainingImg, href: "#request", highlights: [GraduationCap, ClipboardList, ShieldCheck, Users] },
  { img: engineeringImg, href: "#request", highlights: [Settings2, BadgeCheck, ShieldCheck, ClipboardList] },
  { img: remoteEngineerImg, href: telHref(COMPANY.phone), highlights: [Headphones, Radar, Wrench, Wrench] },
  { img: ctaImg, href: "#request", highlights: [LifeBuoy, Package, Cpu, BadgeCheck] },
];

function SlideTitle({ line1, line2 }: { line1: string; line2: string }) {
  const parts = line1.split("\n");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          <br />
        </span>
      ))}
      <span className="text-primary">{line2}</span>
    </>
  );
}

function Hero() {
  const t = useMessages().servicesPage.hero;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = HERO_SLIDES.length;

  // autoplay every 6s, pause on hover
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const goTo = (i: number) => setIndex(((i % total) + total) % total);

  return (
    <section
      className={HERO_SECTION}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={t.aria}
    >
      {/* background image layers — fade transition */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt=""
            aria-hidden="true"
            className={cn(
              "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out",
              i === index ? "opacity-80" : "opacity-0",
            )}
            loading="lazy"
            decoding="async"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f12] via-[#0d0f12]/85 to-[#0d0f12]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f12]/70 via-transparent to-transparent" />
      </div>

      <div className={`${HERO_GRID} ${HERO_COLS}`}>

        {/* LEFT — animated content */}
        <div className={HERO_COPY_COL}>
          {HERO_SLIDES.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== index}
              // `inert` keeps links inside the hidden slides out of the tab
              // order — aria-hidden alone left them focusable.
              inert={i !== index}
              className={cn(
                "transition-opacity duration-700 ease-out",
                i === index
                  ? "relative opacity-100"
                  : "pointer-events-none absolute inset-0 opacity-0",
              )}
            >
              <Eyebrow tone="light">{t.slides[i].eyebrow}</Eyebrow>
              {i === index ? (
                <h1 className={HERO_TITLE}>
                  <SlideTitle line1={t.slides[i].line1} line2={t.slides[i].line2} />
                </h1>
              ) : (
                <div className={HERO_TITLE}>
                  <SlideTitle line1={t.slides[i].line1} line2={t.slides[i].line2} />
                </div>
              )}

              <p className={HERO_LEAD}>
                {t.slides[i].desc}
              </p>

              <div className={HERO_CTA_ROW}>
                <a
                  href={s.href}
                  className={HERO_BTN_PRIMARY}
                >
                  {t.slides[i].cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className={HERO_CARD_GRID}>
                {s.highlights.map((Icon, h) => (
                  <div
                    key={h}
                    className={HERO_CARD}
                  >
                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.6} />
                    <div className="mt-3 text-[calc(12.5*var(--desktop-px-unit))] font-semibold leading-snug text-white">
                      {t.slides[i].highlights[h]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — KPI PANEL (persistent across slides) */}
        <div className={HERO_SIDE_COL}>
          <div className="rounded-2xl border border-white/12 bg-[#111418]/85 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md lg:min-w-[calc(320*var(--desktop-px-unit))]">
            <div className="flex flex-col divide-y divide-white/10">
              {t.kpis.map(({ value, label }, k) => {
                const Icon = HERO_KPI_ICONS[k];
                return (
                <div key={label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-2xl font-extrabold leading-none text-white">
                      {value}
                    </div>
                    <div className="mt-1.5 text-[calc(12*var(--desktop-px-unit))] uppercase tracking-[0.14em] text-white/60">
                      {label}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* NAV ARROWS */}
      <button
        type="button"
        aria-label={t.prev}
        onClick={() => goTo(index - 1)}
        className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:border-primary hover:bg-primary hover:text-primary-foreground md:grid"
      >
        <ArrowRight className="h-4 w-4 rotate-180" />
      </button>
      <button
        type="button"
        aria-label={t.next}
        onClick={() => goTo(index + 1)}
        className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:border-primary hover:bg-primary hover:text-primary-foreground md:grid"
      >
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* PAGINATION DOTS */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={t.goTo(i + 1)}
            aria-current={i === index}
            onClick={() => goTo(i)}
            /* 24x24 hit area (WCAG 2.2 target-size); negative margins keep the
               visible pill size and spacing pixel-identical. */
            className="-mx-1 -my-2 grid h-6 min-w-6 place-items-center px-1 py-2"
          >
            <span
              aria-hidden
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-primary" : "w-3 bg-white/40 hover:bg-white/70",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  HOW WE SUPPORT YOU                                                */
/* ================================================================== */

const STEP_ICONS: LucideIcon[] = [MessageCircle, ClipboardList, Wrench, GraduationCap, Settings2, Headphones];

function HowWeSupport() {
  const t = useMessages().servicesPage.how;
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[100rem] px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.title}
          </h2>
          <div className="mx-auto mt-3 h-[calc(3*var(--desktop-px-unit))] w-14 rounded-full bg-primary" />
        </div>

        <div className="relative mt-16">
          {/* dotted connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[6%] right-[6%] top-[calc(42*var(--desktop-px-unit))] hidden h-px border-t-2 border-dotted border-primary/60 md:block"
          />
          <ol className="relative grid grid-cols-2 gap-y-12 sm:grid-cols-3 md:grid-cols-6 md:gap-y-0">
            {t.steps.map(({ title, desc }, i) => {
              const Icon = STEP_ICONS[i];
              return (
              <li key={title} className="relative flex flex-col items-center px-3 text-center">
                <div className="relative grid h-[calc(84*var(--desktop-px-unit))] w-[calc(84*var(--desktop-px-unit))] place-items-center rounded-full border border-border bg-white shadow-sm">
                  <Icon className="h-8 w-8 text-foreground" strokeWidth={1.5} />
                  <span className="absolute -bottom-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-[calc(10*var(--desktop-px-unit))] font-bold text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-6 font-display text-[calc(15*var(--desktop-px-unit))] font-bold text-foreground">
                  {title}
                </div>
                <p className="mt-2 max-w-[calc(180*var(--desktop-px-unit))] text-[calc(12.5*var(--desktop-px-unit))] leading-snug text-muted-foreground">
                  {desc}
                </p>
              </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  OUR CORE SERVICES                                                 */
/* ================================================================== */

const CORE: { icon: LucideIcon; img: string }[] = [
  { icon: Wrench, img: cathImg },
  { icon: Settings2, img: engineeringImg },
  { icon: GraduationCap, img: trainingImg },
  { icon: Package, img: warehouseImg },
  { icon: Headphones, img: remoteEngineerImg },
  { icon: Radar, img: remoteImg },
];

type CoreText = { title: string; desc: string; bullets: string[] };

function ServiceCard({ item, text, learnMore }: { item: (typeof CORE)[number]; text: CoreText; learnMore: string }) {
  const Icon = item.icon;
  return (
    <article className="grid grid-cols-[42%_58%] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
      <div className="relative">
        <img
          src={item.img}
          alt={text.title}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex flex-col p-4 sm:p-6">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 sm:h-9 sm:w-9">
            <Icon className="h-4 w-4 text-primary sm:h-4.5 sm:w-4.5" strokeWidth={1.7} />
          </div>
          <h3 className="min-w-0 font-display text-[calc(17*var(--desktop-px-unit))] font-extrabold leading-tight text-foreground [overflow-wrap:anywhere]">
            {text.title}
          </h3>
        </div>
        <p className="mt-2 text-[calc(13*var(--desktop-px-unit))] leading-snug text-muted-foreground sm:mt-3 sm:leading-relaxed">
          {text.desc}
        </p>
        <ul className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5">
          {text.bullets.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 text-[calc(12.5*var(--desktop-px-unit))] leading-snug text-foreground/85"
            >
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary/15">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <a
          href="#request"
          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[calc(12.5*var(--desktop-px-unit))] font-semibold text-primary hover:underline sm:mt-4 sm:min-h-0"
        >
          {learnMore} <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

function CoreServices() {
  const t = useMessages().servicesPage.core;
  return (
    <section className="bg-white pb-12 sm:pb-20">
      <div className="mx-auto max-w-[100rem] px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.title}
          </h2>
          <div className="mx-auto mt-3 h-[calc(3*var(--desktop-px-unit))] w-14 rounded-full bg-primary" />
        </div>
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CORE.map((c, i) => (
            <ServiceCard key={i} item={c} text={t.items[i]} learnMore={t.learnMore} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  EQUIPMENT WE SUPPORT                                              */
/* ================================================================== */

const EQUIPMENT_IMGS = [mriImg, ctImg, cathImg, petImg, xrayImg, usImg];

function Equipment() {
  const t = useMessages().servicesPage.equipment;
  return (
    <section className="bg-white pb-20">
      <div className="mx-auto max-w-[100rem] px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.title}
          </h2>
          <div className="mx-auto mt-3 h-[calc(3*var(--desktop-px-unit))] w-14 rounded-full bg-primary" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {EQUIPMENT_IMGS.map((img, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img}
                  alt={t.names[i]}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-[calc(14*var(--desktop-px-unit))] font-bold text-foreground">
                  {t.names[i]}
                </h3>
                <ul className="mt-3 space-y-1 text-[calc(12*var(--desktop-px-unit))] text-muted-foreground">
                  {t.services.map((s) => (
                    <li key={s} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-muted-foreground/60" />
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href="#request"
                  className="mt-3 inline-flex items-center gap-1 text-[calc(11.5*var(--desktop-px-unit))] font-semibold text-primary hover:underline"
                >
                  {t.learnDetails} <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  WHY HOSPITALS CHOOSE ABUFARHA                                     */
/* ================================================================== */

const WHY_ICONS: LucideIcon[] = [ShieldCheck, BadgeCheck, Radar, MapPin];

function WhyChoose() {
  const t = useMessages().servicesPage.why;
  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-[100rem] px-6 lg:px-10">
        <div className="grid items-center gap-8 rounded-2xl bg-[#0d0f12] px-8 py-10 text-white lg:grid-cols-[minmax(0,calc(240*var(--desktop-px-unit)))_1fr]">
          <h2 className="font-display text-[calc(26*var(--desktop-px-unit))] font-extrabold leading-tight">
            {t.title1}
            <br />
            {t.title2}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.items.map(({ title, desc }, i) => {
              const Icon = WHY_ICONS[i];
              return (
              <div key={title} className="flex flex-col">
                <div className="grid h-10 w-10 place-items-center rounded-full border border-primary/40 bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.7} />
                </div>
                <div className="mt-4 font-display text-[calc(15*var(--desktop-px-unit))] font-bold text-white">
                  {title}
                </div>
                <p className="mt-2 text-[calc(12.5*var(--desktop-px-unit))] leading-relaxed text-white/65">
                  {desc}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  COVERAGE + REQUEST FORM                                           */
/* ================================================================== */

const SERVICE_TYPES = [
  "Installation & Commissioning",
  "Preventive Maintenance",
  "Corrective Maintenance",
  "Clinical Training",
  "Remote Diagnostics",
  "Spare Parts Supply",
];
const EQUIPMENT_TYPES = [
  "MRI",
  "CT Scanner",
  "Cath Lab",
  "PET/CT",
  "X-Ray / Fluoroscopy",
  "Ultrasound",
  "Patient Monitor",
  "Other",
];

function AfricaMap({ label }: { label: (n: number) => string }) {
  const supported = useMemo(() => AFRICA_COUNTRIES.filter((c) => c.sup).length, []);
  return (
    <svg
      viewBox={`0 -60 ${MAP_W} ${MAP_H + 60}`}
      className="h-auto w-full"
      aria-label={label(supported)}
    >
      {AFRICA_COUNTRIES.map((c) => (
        <path
          key={c.name}
          d={c.d}
          fill={c.sup ? "var(--primary)" : "#E5E7EB"}
          stroke="#ffffff"
          strokeWidth={0.6}
        />
      ))}
    </svg>
  );
}

function Coverage() {
  const leadMessages = useMessages();
  const locale = useLocale();
  const t = leadMessages.servicesPage;
  const f = t.form;
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phone, setPhone] = useState("");
  const [countryIso, setCountryIso] = useState("");
  const countryPicked = useRef(false);

  // Prefill Country from the shared IP lookup; never override a manual pick.
  useEffect(() => {
    let cancelled = false;
    geoService.detectCountry().then(({ iso2 }) => {
      if (cancelled || countryPicked.current || !iso2) return;
      if (SERVICE_COUNTRIES.some((c) => c.iso2 === iso2)) setCountryIso((prev) => prev || iso2);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const [botField, setBotField] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (phone.replace(/\D/g, "").length < 6) {
      setError(f.phoneInvalid);
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitLead({
        data: {
          source: "service",
          fullName: get("fullName"),
          email: get("email"),
          phone,
          organization: get("facility"),
          country: SERVICE_COUNTRIES.find((c) => c.iso2 === countryIso)?.name ?? "",
          interest: get("serviceType"),
          product: get("equipmentType"),
          message: [
            get("serial") ? `Serial number: ${get("serial")}` : "",
            get("visitDate") ? `Preferred visit date: ${get("visitDate")}` : "",
            get("description"),
          ]
            .filter(Boolean)
            .join("\n\n"),
          consent: true,
          pagePath: typeof window !== "undefined" ? window.location.pathname : "",
          botField,
        },
      });
      if (!res.ok) {
        setError(leadFailureText(leadMessages, res.reason));
        return;
      }
      setSubmitted(true);
    } catch {
      setError(leadMessages.form.failed);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="request" className="bg-[#F5F6F8] py-16 lg:py-20">
      <div className="mx-auto grid max-w-[100rem] gap-8 px-6 lg:grid-cols-2 lg:px-10">
        {/* LEFT — coverage */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="font-display text-2xl font-extrabold text-foreground">{t.coverage.title}</h2>
          <p className="mt-2 max-w-sm text-[calc(13.5*var(--desktop-px-unit))] text-muted-foreground">
            {t.coverage.lead}
          </p>

          <div className="mt-6 flex items-start gap-6">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="font-display text-3xl font-extrabold text-foreground">{statText(STATS.countries)}</div>
                <div className="mt-1 text-[calc(11.5*var(--desktop-px-unit))] uppercase tracking-wider text-muted-foreground">
                  {t.coverage.countries}
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-foreground">{statText(STATS.projects)}</div>
                <div className="mt-1 text-[calc(11.5*var(--desktop-px-unit))] uppercase tracking-wider text-muted-foreground">
                  {t.coverage.projects}
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-foreground">{statText(STATS.support)}</div>
                <div className="mt-1 text-[calc(11.5*var(--desktop-px-unit))] uppercase tracking-wider text-muted-foreground">
                  {t.coverage.support}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden">
            <AfricaMap label={t.coverage.mapAria} />
          </div>

          <div className="mt-4 flex items-center gap-6 text-[calc(12*var(--desktop-px-unit))] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-primary" /> {t.coverage.presence}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-gray-300" /> {t.coverage.partners}
            </span>
          </div>
        </div>

        {/* RIGHT — form */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="font-display text-2xl font-extrabold text-foreground">
            {f.title}
          </h2>
          <p className="mt-2 text-[calc(13.5*var(--desktop-px-unit))] text-muted-foreground">
            {f.lead}
          </p>

          {submitted ? (
            <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-6 text-center">
              <BadgeCheck className="mx-auto h-8 w-8 text-primary" />
              <div className="mt-3 font-display text-lg font-bold text-foreground">
                {f.doneTitle}
              </div>
              <p className="mt-1 text-[calc(13*var(--desktop-px-unit))] text-muted-foreground">
                {f.doneBody}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="relative mt-6 grid gap-4 sm:grid-cols-2">
              <Honeypot value={botField} onChange={setBotField} />
              <Field label={f.fullName} required>
                <input name="fullName" autoComplete="name" required maxLength={120} className={inputCls} />
              </Field>
              <Field label={f.facility} required>
                <input name="facility" autoComplete="organization" required maxLength={160} className={inputCls} />
              </Field>
              <Field label={f.email} required>
                <input name="email" type="email" autoComplete="email" required maxLength={255} className={inputCls} />
              </Field>
              <Field label={f.phone} required>
                <PhoneField value={phone} onChange={setPhone} country={countryIso || undefined} />
              </Field>
              <Field label={f.country} required>
                <select
                  name="country"
                  required
                  className={inputCls}
                  value={countryIso}
                  onChange={(e) => {
                    countryPicked.current = true;
                    setCountryIso(e.target.value);
                  }}
                >
                  <option value="" disabled>
                    {f.selectCountry}
                  </option>
                  {SERVICE_COUNTRIES.map((c) => (
                    <option key={c.iso2} value={c.iso2}>
                      {countryNameIn(locale, c.iso2, c.name)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={f.serviceType} required>
                <select name="serviceType" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    {f.selectService}
                  </option>
                  {SERVICE_TYPES.map((s, i) => (
                    <option key={s} value={s}>{f.serviceTypes[i]}</option>
                  ))}
                </select>
              </Field>
              <Field label={f.equipmentType}>
                <select name="equipmentType" className={inputCls} defaultValue="">
                  <option value="" disabled>
                    {f.selectEquipment}
                  </option>
                  {EQUIPMENT_TYPES.map((s, i) => (
                    <option key={s} value={s}>{f.equipmentTypes[i]}</option>
                  ))}
                </select>
              </Field>
              <Field label={f.serial}>
                <input name="serial" maxLength={80} className={inputCls} />
              </Field>
              <Field label={f.visitDate}>
                <input name="visitDate" type="date" className={inputCls} />
              </Field>
              <Field label={f.description} required>
                <textarea
                  name="description"
                  required
                  maxLength={1500}
                  rows={1}
                  placeholder={f.descriptionPh}
                  className={cn(inputCls, "resize-none")}
                />
              </Field>

              <p className="text-[calc(12.5*var(--desktop-px-unit))] text-muted-foreground sm:col-span-2">
                {f.photosA}{" "}
                <a
                  href={whatsappUrl("Hello AbuFarha Medical Supplies, I'm sending photos for my service request.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  {f.photosLink}
                </a>{" "}
                {f.photosB}
              </p>

              <label className="flex cursor-pointer items-start gap-2.5 text-[calc(12.5*var(--desktop-px-unit))] leading-relaxed text-muted-foreground sm:col-span-2">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[color:var(--primary)]"
                />
                <span>
                  {f.consentA}{" "}
                  <Link to="/privacy-policy" className="font-semibold text-primary hover:underline">
                    {f.privacy}
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70"
              >
                {submitting ? f.submitting : f.submit} <ArrowRight className="h-4 w-4" />
              </button>
              {error && (
                <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-[calc(13.5*var(--desktop-px-unit))] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[calc(12*var(--desktop-px-unit))] font-semibold text-foreground/80">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}

/* ================================================================== */
/*  EMERGENCY CTA                                                     */
/* ================================================================== */

function EmergencyCTA() {
  const t = useMessages().servicesPage.emergency;
  return (
    <section className="relative isolate overflow-hidden bg-[#0d0f12] text-white">
      <div className="absolute inset-y-0 right-0 w-1/2">
        <img
          src={ctaImg}
          alt={t.imgAlt}
          className="h-full w-full object-cover opacity-70"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f12] via-[#0d0f12]/70 to-transparent" />
      </div>
      <div className="relative mx-auto grid max-w-[100rem] gap-8 px-6 py-14 lg:grid-cols-[1.1fr_1fr] lg:px-10">
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            {t.title1}
            <br />
            <span className="text-primary">{t.title2}</span>
          </h2>
          <p className="mt-3 max-w-md text-[calc(13.5*var(--desktop-px-unit))] text-white/70">
            {t.lead}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <a
              href={telHref(COMPANY.phone)}
              className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 transition hover:border-primary/40"
            >
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <div className="text-[calc(12*var(--desktop-px-unit))] uppercase tracking-wider text-white/60 [overflow-wrap:anywhere]">
                  {t.call}
                </div>
                <div className="mt-1 text-[calc(13.5*var(--desktop-px-unit))] font-semibold text-white [overflow-wrap:anywhere]">
                  {COMPANY.phone}
                </div>
              </div>
            </a>
            <a
              href={whatsappUrl()}
              className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 transition hover:border-primary/40"
            >
              <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <div className="text-[calc(12*var(--desktop-px-unit))] uppercase tracking-wider text-white/60 [overflow-wrap:anywhere]">
                  {t.whatsapp}
                </div>
                <div className="mt-1 text-[calc(13.5*var(--desktop-px-unit))] font-semibold text-white [overflow-wrap:anywhere]">
                  {t.chat}
                </div>
              </div>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 transition hover:border-primary/40"
            >
              <Mail className="h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <div className="text-[calc(12*var(--desktop-px-unit))] uppercase tracking-wider text-white/60 [overflow-wrap:anywhere]">
                  {t.email}
                </div>
                <div className="mt-1 text-[calc(13.5*var(--desktop-px-unit))] font-semibold text-white [overflow-wrap:anywhere]">
                  {COMPANY.email}
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */

const SERVICE_REFS = SERVICE_ITEMS.map((item) => item.id);

export function ServicesPage() {
  // The related-knowledge block lists Knowledge Center articles, which are
  // English-only for now; French and Spanish pages leave it out until they
  // are translated, so those pages stay single-language.
  const locale = useLocale();
  return (
    <>
      <Hero />
      <HowWeSupport />
      <CoreServices />
      <Equipment />
      <WhyChoose />
      <Coverage />
      <EmergencyCTA />
      {locale === "en" && <ExploreRelatedKnowledge refs={SERVICE_REFS} preset="service" />}
    </>
  );
}
