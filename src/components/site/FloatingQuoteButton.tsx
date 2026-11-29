import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { openQuoteModal, onQuoteModalState } from "@/lib/quote-modal";

/**
 * Sits directly above the floating WhatsApp button (which uses --af-wa-base
 * of 16px mobile / 24px desktop plus the safe-area inset). Total offset =
 * WA base + WA button height + a 12px gap.
 */
export function FloatingQuoteButton() {
  const t = useT();
  const [footerLift, setFooterLift] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  // Each page renders its own <footer>; re-bind the footer watcher per route.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => onQuoteModalState(setModalOpen), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const footer = document.querySelector("footer");

    const compute = () => {
      // Query fresh each time so a footer from a previous page is never used.
      const current = document.querySelector("footer");
      if (!current) return setFooterLift(0);
      const rect = current.getBoundingClientRect();
      const vh = window.innerHeight;
      const overlap = vh - rect.top;
      setFooterLift(Math.min(Math.max(0, overlap + 40), Math.max(0, window.innerHeight - 440)));
    };
    observer.current = new IntersectionObserver(() => compute(), {
      threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1],
    });
    if (footer) observer.current.observe(footer);
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    compute();
    return () => {
      observer.current?.disconnect();
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [pathname]);

  return (
    <>
      <style>{`
        .af-quote-wrap { --af-quote-base: 84px; }
        /* Phones: sit beside WhatsApp in one row instead of stacking above it. */
        @media (max-width: 639px) { .af-quote-wrap { --af-quote-base: 22px; right: 84px; } }
        @media (min-width: 1024px) { .af-quote-wrap { --af-quote-base: 100px; } }
      `}</style>
      <aside
        aria-label={t.common.requestQuote}
        className={`af-quote-wrap fixed right-4 z-[90] transition-all duration-300 ease-out sm:right-6 ${modalOpen ? "pointer-events-none opacity-0 translate-y-2" : "opacity-100"}`}
        aria-hidden={modalOpen}
        style={{
          bottom: `calc(var(--af-quote-base) + env(safe-area-inset-bottom, 0px) + var(--af-cookie-bar, 0px) + ${footerLift}px)`,
        }}
      >
        <button
          type="button"
          onClick={() => openQuoteModal({ source: "floating" })}
          aria-label={t.common.requestQuote}
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_20px_-8px_rgba(15,23,42,0.35)] transition-all duration-[220ms] ease-out hover:scale-[1.04] hover:shadow-[0_12px_28px_-10px_rgba(15,23,42,0.4)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:px-5 sm:py-3.5"
        >
          <FileText className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          <span className="hidden sm:inline">{t.common.requestQuote}</span>
          <span className="sm:hidden">{t.common.quoteShort}</span>
        </button>
      </aside>
    </>
  );
}
