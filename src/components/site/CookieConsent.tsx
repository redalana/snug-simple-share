import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie, Settings2, X } from "lucide-react";
import { useT } from "@/lib/i18n";

const STORAGE_KEY = "af_cookie_consent_v1";
type Prefs = { necessary: true; analytics: boolean; marketing: boolean; functional: boolean };

function readPrefs(): Prefs | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Prefs) : null;
  } catch {
    return null;
  }
}

/**
 * Persist the choice and immediately push it into Google Consent Mode v2 so
 * analytics only ever measures visitors who opted in.
 */
function savePrefs(p: Prefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* noop */
  }
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", {
    analytics_storage: p.analytics ? "granted" : "denied",
    ad_storage: p.marketing ? "granted" : "denied",
    ad_user_data: p.marketing ? "granted" : "denied",
    ad_personalization: p.marketing ? "granted" : "denied",
  });
}

export function CookieConsent() {
  const t = useT();
  const [visible, setVisible] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const existing = readPrefs();
    if (!existing) setVisible(true);
  }, []);

  // While the banner is on screen it is a fixed bottom bar, so it would cover
  // page content and the floating widgets. Publish its height as
  // --af-cookie-bar and reserve the same amount of scroll room at the end of
  // the page; both are removed the moment the banner is dismissed.
  useEffect(() => {
    const root = document.documentElement;
    const clear = () => {
      root.style.removeProperty("--af-cookie-bar");
      document.body.style.removeProperty("padding-bottom");
    };
    if (!visible) {
      clear();
      return;
    }
    const el = barRef.current;
    if (!el) return;
    const apply = () => {
      const h = `${Math.ceil(el.getBoundingClientRect().height)}px`;
      root.style.setProperty("--af-cookie-bar", h);
      document.body.style.paddingBottom = h;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      clear();
    };
  }, [visible, showCustom]);

  const acceptAll = () => {
    const p: Prefs = { necessary: true, analytics: true, marketing: true, functional: true };
    savePrefs(p);
    setVisible(false);
  };
  const rejectNonEssential = () => {
    const p: Prefs = { necessary: true, analytics: false, marketing: false, functional: false };
    savePrefs(p);
    setVisible(false);
  };
  const savePreferences = () => {
    savePrefs(prefs);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      role="region"
      aria-label={t.cookie.region}
      className="fixed inset-x-0 bottom-0 z-[95] p-3 sm:p-4"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-white/92 p-3.5 shadow-[0_10px_30px_-16px_rgba(15,23,42,0.25)] backdrop-blur-md sm:p-4">
        {!showCustom ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-start gap-3 sm:flex-1">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Cookie className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1 text-sm text-foreground/90">
                <div className="font-display text-sm font-semibold text-foreground">
                  {t.cookie.title}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t.cookie.body}{" "}
                  <Link to="/privacy-policy" className="font-semibold text-primary hover:underline">
                    {t.cookie.privacy}
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
              <button
                onClick={() => setShowCustom(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
              >
                <Settings2 className="h-3.5 w-3.5" /> {t.cookie.customize}
              </button>
              <button
                onClick={rejectNonEssential}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
              >
                {t.cookie.reject}
              </button>
              <button
                onClick={acceptAll}
                className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary-dark"
              >
                {t.cookie.acceptAll}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-lg font-bold text-foreground">
                  {t.cookie.prefsTitle}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t.cookie.prefsBody}
                </p>
              </div>
              <button
                onClick={() => setShowCustom(false)}
                aria-label={t.cookie.closePrefs}
                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {(
                [
                  {
                    k: "necessary",
                    label: t.cookie.necessary,
                    desc: t.cookie.necessaryDesc,
                    locked: true,
                  },
                  {
                    k: "analytics",
                    label: t.cookie.analytics,
                    desc: t.cookie.analyticsDesc,
                    locked: false,
                  },
                  {
                    k: "marketing",
                    label: t.cookie.marketing,
                    desc: t.cookie.marketingDesc,
                    locked: false,
                  },
                  {
                    k: "functional",
                    label: t.cookie.functional,
                    desc: t.cookie.functionalDesc,
                    locked: false,
                  },
                ] as const
              ).map((row) => {
                const checked = row.locked ? true : (prefs as Record<string, boolean>)[row.k];
                return (
                  <label
                    key={row.k}
                    className={`flex items-start gap-3 rounded-xl border border-border bg-secondary/30 p-3 ${row.locked ? "opacity-80" : "cursor-pointer"}`}
                  >
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 accent-[color:var(--primary)]"
                      disabled={row.locked}
                      checked={checked}
                      onChange={(e) => setPrefs((p) => ({ ...p, [row.k]: e.target.checked }))}
                    />
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {row.label}
                      </span>
                      <span className="block text-xs text-muted-foreground">{row.desc}</span>
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <Link
                to="/privacy-policy"
                className="mr-auto text-xs font-semibold text-primary hover:underline"
              >
                {t.cookie.privacy}
              </Link>
              <button
                onClick={rejectNonEssential}
                className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary"
              >
                {t.cookie.rejectNonEssential}
              </button>
              <button
                onClick={savePreferences}
                className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-dark"
              >
                {t.cookie.save}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
