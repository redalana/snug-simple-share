import type { LucideIcon } from "lucide-react";
import {
  Stethoscope,
  Wrench,
  Building2,
  FlaskConical,
  Package,
  Brain,
  Hospital,
  Handshake,
  ArrowRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Eyebrow } from "@/components/site/Eyebrow";
import { getClinicalProgram, type ClinicalProgram } from "@/lib/clinical-programs";
import { useT, type Messages } from "@/lib/i18n";

type Item = {
  Icon: LucideIcon;
  label: string;
  highlight: string;
};

const buildItems = (v: ClinicalProgram["visit"], t: Messages["visit"]): Item[] => [
  { Icon: Stethoscope, label: v.specialistsLabel, highlight: v.specialistsHighlight },
  { Icon: Wrench, label: t.engineers[0], highlight: t.engineers[1] },
  { Icon: Building2, label: t.hq[0], highlight: t.hq[1] },
  { Icon: FlaskConical, label: t.labs[0], highlight: t.labs[1] },
  { Icon: Package, label: t.warehouse[0], highlight: t.warehouse[1] },
  {
    Icon: Brain,
    label: v.workflowLabel,
    highlight: v.workflowHighlight,
  },
  { Icon: Hospital, label: t.hospitals[0], highlight: t.hospitals[1] },
  { Icon: Handshake, label: t.leadership[0], highlight: t.leadership[1] },
];

// Subtle medical sky-blue accent — complements primary red without replacing it.
const ACCENT = "#38BDF8";

function renderLabel(label: string, highlight: string) {
  const idx = label.indexOf(highlight);
  if (idx === -1) return label;
  return (
    <>
      {label.slice(0, idx)}
      <span className="font-semibold text-ink">{highlight}</span>
      {label.slice(idx + highlight.length)}
    </>
  );
}

export function VisitAbuFarha({
  program = getClinicalProgram("/programs/stroke-care"),
}: {
  program?: ClinicalProgram;
}) {
  const t = useT().visit;
  const v = t.programs[program.path] ?? program.visit;
  const ITEMS = buildItems(v, t);
  const [introA, introB] = t.intro.split("{lead}");
  return (
    <>
      <section
        id="visit-abufarha"
        className="relative overflow-hidden bg-gradient-to-b from-white to-secondary/40 py-16 lg:py-24"
      >
        <div className="relative mx-auto max-w-[94rem] px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            {/* LEFT — headline + description */}
            <div className="lg:pr-6">
              <Eyebrow index="01">{t.eyebrow}</Eyebrow>
              <h2 className="mt-10 font-display text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.75rem] lg:text-[3rem]">
                {v.headline}
                <span className="mt-2 block text-primary">{t.beforeYouInvest}</span>
              </h2>
              <p className="mt-10 max-w-xl text-base leading-[1.8] text-muted-foreground sm:text-[1.05rem]">
                {introA}
                {v.lead}
                {introB}
              </p>

              <p
                className="mt-14 max-w-xl border-l-[3px] pl-7 font-display text-[1.5rem] font-extrabold leading-[1.3] tracking-[-0.015em] text-ink sm:text-[1.7rem] lg:text-[1.85rem]"
                style={{ borderColor: ACCENT }}
              >
                {v.bannerLead}{" "}
                <span className="text-primary">{t.region}</span> {t.since}
              </p>
            </div>

            {/* RIGHT — premium checklist */}
            <ul className="flex flex-col divide-y divide-border/60">
              {ITEMS.map(({ Icon, label, highlight }) => (
                <li
                  key={label}
                  className="group flex items-center gap-5 py-7 transition-colors first:pt-0 last:pb-0"
                >
                  <span
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: `${ACCENT}1A`, color: ACCENT }}
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <span className="font-display text-[1.2rem] font-semibold leading-snug tracking-tight text-[#1F2937] sm:text-[1.3rem]">
                    {renderLabel(label, highlight)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing banner */}
      <section className="relative overflow-hidden bg-ink py-16 lg:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,_var(--primary),transparent_70%)] opacity-20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle, ${ACCENT}, transparent 70%)` }}
        />
        <div className="relative mx-auto max-w-[80rem] px-6 text-center lg:px-10">
          <h2 className="mx-auto max-w-4xl font-display text-[1.9rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[2.4rem] lg:text-[2.7rem]">
            {v.bannerLead}
            <span className="text-primary"> {t.region} </span>
            {t.since}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.75] text-white/70">
            {v.bannerBody}
          </p>
          <div className="mt-9 flex justify-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-[0_18px_44px_-16px_rgba(220,38,38,0.6)] transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              {t.schedule}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
