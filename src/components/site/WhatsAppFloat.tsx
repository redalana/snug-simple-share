import { useT } from "@/lib/i18n";
import { whatsappUrl } from "@/config/companyFacts";
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { onQuoteModalState } from "@/lib/quote-modal";

const WA_URL =
  whatsappUrl("Hello AbuFarha Medical Supplies, I would like to inquire about your medical equipment.");
const TOOLTIP_STORAGE_KEY = "af_wa_tooltip_dismissed";

export function WhatsAppFloat() {
  const t = useT();
  const [showTooltip, setShowTooltip] = useState(false);
  const footerObserver = useRef<IntersectionObserver | null>(null);
  const [footerLift, setFooterLift] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  // Each page renders its own <footer>; re-bind the footer watcher per route.
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => onQuoteModalState(setModalOpen), []);

  // Tooltip: desktop only, appears after a delay, auto-hides after 5s, remembers dismissal.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    try {
      if (sessionStorage.getItem(TOOLTIP_STORAGE_KEY) === "1") return;
    } catch {
      /* noop */
    }
    const showT = window.setTimeout(() => setShowTooltip(true), 2000);
    const hideT = window.setTimeout(() => setShowTooltip(false), 7000);
    return () => {
      window.clearTimeout(showT);
      window.clearTimeout(hideT);
    };
  }, []);

  // Smart footer avoidance: lift the button so it keeps ≥40px clearance above the footer.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const footer = document.querySelector("footer");

    const compute = () => {
      // Query fresh each time so a footer from a previous page is never used.
      const current = document.querySelector("footer");
      if (!current) return setFooterLift(0);
      const rect = current.getBoundingClientRect();
      const vh = window.innerHeight;
      // How much the footer overlaps the base button zone (bottom of viewport).
      const overlap = vh - rect.top;
      // Cap so the whole floating stack stays on screen over tall footers.
      const lift = Math.min(Math.max(0, overlap + 40), Math.max(0, vh - 440));
      setFooterLift(lift);
    };

    footerObserver.current = new IntersectionObserver(() => compute(), {
      threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1],
    });
    if (footer) footerObserver.current.observe(footer);
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    compute();
    return () => {
      footerObserver.current?.disconnect();
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [pathname]);

  const dismissTooltip = () => {
    setShowTooltip(false);
    try {
      sessionStorage.setItem(TOOLTIP_STORAGE_KEY, "1");
    } catch {
      /* noop */
    }
  };

  return (
    <>
      <style>{`
        @keyframes af-wa-pulse {
          0%, 88%, 100% { box-shadow: 0 10px 30px rgba(0,0,0,0.18), 0 0 0 0 rgba(37,211,102,0.55); }
          92% { box-shadow: 0 10px 30px rgba(0,0,0,0.18), 0 0 0 14px rgba(37,211,102,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .af-wa-btn { animation: none !important; }
        }
      `}</style>
      <aside
        aria-label={t.floating.waRegion}
        className={`af-wa-wrap fixed right-4 z-[90] flex flex-row-reverse items-center gap-3 transition-all duration-300 ease-out sm:right-6 ${modalOpen ? "pointer-events-none opacity-0 translate-y-2" : "opacity-100"}`}
        aria-hidden={modalOpen}
        style={{
          bottom: `calc(var(--af-wa-base, 16px) + env(safe-area-inset-bottom, 0px) + var(--af-cookie-bar, 0px) + ${footerLift}px)`,
        }}
      >
        <style>{`
          @media (min-width: 1024px) {
            .af-wa-wrap { --af-wa-base: 24px; }
          }
        `}</style>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.waAria}
          onClick={dismissTooltip}
          className="af-wa-btn group grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-transform duration-[250ms] ease-out hover:scale-[1.08] hover:shadow-[0_14px_36px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:h-[60px] sm:w-[60px]"
          style={{ animation: "af-wa-pulse 6s ease-in-out infinite" }}
        >
          <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
        </a>

        {showTooltip && (
          <div
            role="status"
            className="hidden animate-fade-in items-start gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] lg:flex"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold text-foreground">{t.floating.waNeedHelp}</div>
              <div className="text-xs text-muted-foreground">{t.floating.waChat}</div>
            </div>
            <button
              type="button"
              onClick={dismissTooltip}
              aria-label={t.floating.waDismiss}
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
