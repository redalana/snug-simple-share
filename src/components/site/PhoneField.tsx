import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Globe, Search } from "lucide-react";

import {
  usePhoneInput,
  defaultCountries,
  parseCountry,
  FlagImage,
} from "react-international-phone";
import "react-international-phone/style.css";
import { AsYouType, getCountryCallingCode } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import { Popover, PopoverContent, PopoverTrigger, PopoverAnchor } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { geoService } from "@/lib/services/geoService";
import { countryNameIn, useLocale, useT } from "@/lib/i18n";

type ParsedCountry = ReturnType<typeof parseCountry>;

const COUNTRIES: ParsedCountry[] = defaultCountries
  .map(parseCountry)
  .sort((a, b) => a.name.localeCompare(b.name));

interface PhoneFieldProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  hasError?: boolean;
  /** Starting country (ISO2) shown until detection resolves. */
  defaultCountry?: string;
  /** Detect the visitor's country (shared geoService IP lookup). "ip" kept as an alias of true. */
  detect?: boolean | "ip";
  /** Country (ISO2) chosen in the form's Country field; the dial code follows it whenever it changes. */
  country?: string;
}

export function PhoneField({ id, value, onChange, className, hasError, defaultCountry = "jo", detect = true, country: linkedCountry }: PhoneFieldProps) {
  const reduceMotion = useReducedMotion();
  const pt = useT().form.phone;
  const locale = useLocale();
  const cn2 = (iso2: string, name: string) => countryNameIn(locale, iso2, name);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const userPicked = useRef(false);

  // Neutral until the real country is known ��� no guessed dial code is ever shown.
  const [status, setStatus] = useState<"detecting" | "ready" | "unknown">(() =>
    !detect || linkedCountry ? "ready" : "detecting",
  );
  const { inputValue, country, setCountry, handlePhoneValueChange, inputRef } = usePhoneInput({
    defaultCountry,
    value,
    countries: defaultCountries,
    disableDialCodeAndPrefix: true,
    onChange: (data) => onChange(data.phone),
  });

  // Auto-detect visitor country once, unless the form links a Country field
  // or the visitor already picked a dial code.
  useEffect(() => {
    if (!detect || linkedCountry !== undefined) return;
    let cancelled = false;
    geoService.detectCountry().then(({ iso2 }) => {
      if (cancelled || userPicked.current) return;
      if (!iso2 || !COUNTRIES.some((c) => c.iso2 === iso2)) {
        setStatus((s) => (s === "ready" ? s : "unknown"));
        return;
      }
      if (iso2 !== country.iso2) setCountry(iso2);
      setStatus("ready");
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow the form's Country field when it changes (detected or manual).
  useEffect(() => {
    if (!linkedCountry || !COUNTRIES.some((c) => c.iso2 === linkedCountry)) return;
    if (linkedCountry !== country.iso2) setCountry(linkedCountry);
    setStatus("ready");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedCountry]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/[^\d]/g, "");
    return COUNTRIES.filter((c) => {
      return (
        c.name.toLowerCase().includes(q) ||
        cn2(c.iso2, c.name).toLowerCase().includes(q) ||
        c.iso2.includes(q) ||
        (digits && c.dialCode.includes(digits)) ||
        `+${c.dialCode}`.includes(q)
      );
    });
  }, [query]);

  const scrollActiveIntoView = (idx: number) => {
    requestAnimationFrame(() => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${idx}"]`);
      el?.scrollIntoView({ block: "nearest" });
    });
  };

  useEffect(() => {
    setActiveIndex(0);
    listRef.current?.scrollTo({ top: 0 });
  }, [query]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => searchRef.current?.focus(), 60);
      const idx = filtered.findIndex((c) => c.iso2 === country.iso2);
      const target = idx >= 0 ? idx : 0;
      setActiveIndex(target);
      scrollActiveIntoView(target);
      return () => clearTimeout(t);
    }
    setQuery("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const selectCountry = (iso: string) => {
    userPicked.current = true;
    setCountry(iso);
    setStatus("ready");
    setOpen(false);
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const onSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = Math.min(i + 1, filtered.length - 1);
        scrollActiveIntoView(next);
        return next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = Math.max(i - 1, 0);
        scrollActiveIntoView(next);
        return next;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[activeIndex];
      if (c) selectCountry(c.iso2);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const dialCode = country.dialCode;
  const ready = status === "ready";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div
          className={cn(
            "flex h-12 items-stretch overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-200",
            "focus-within:border-primary focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/10 focus-within:shadow-[0_6px_20px_-8px_var(--primary)]",
            hasError && "border-destructive",
            className,
          )}
        >
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={
                ready
                  ? pt.selected(cn2(country.iso2, country.name), dialCode)
                  : status === "detecting"
                    ? pt.detectingAria
                    : pt.choose
              }
              className="flex shrink-0 items-center gap-2 border-r border-border/80 px-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-secondary/60 focus-visible:outline-none focus-visible:bg-secondary/70"
            >
              {ready ? (
                <>
                  <FlagImage
                    iso2={country.iso2}
                    className="h-4 w-6 rounded-[calc(3*var(--desktop-px-unit))] object-cover shadow-sm"
                  />
                  <span className="tabular-nums text-muted-foreground">+{dialCode}</span>
                </>
              ) : (
                <>
                  <Globe
                    className={cn("h-4 w-4 text-muted-foreground", status === "detecting" && "animate-pulse")}
                    aria-hidden
                  />
                  <span className="text-muted-foreground">{status === "detecting" ? "…" : pt.code}</span>
                </>
              )}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-muted-foreground transition-transform duration-300",
                  open && "rotate-180",
                )}
              />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            sideOffset={6}
            className="w-[var(--radix-popover-trigger-width)] min-w-[calc(280*var(--desktop-px-unit))] overflow-hidden rounded-2xl border-border/80 p-0 shadow-(--shadow-elevated)"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* sticky search */}
                  <div className="sticky top-0 z-10 border-b border-border/70 bg-white/95 p-2.5 backdrop-blur">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        ref={searchRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={onSearchKeyDown}
                        placeholder={pt.search}
                        aria-label={pt.searchAria}
                        className="h-10 rounded-lg border-border bg-secondary/40 pl-9 text-sm focus-visible:border-primary focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/15"
                      />
                    </div>
                  </div>

                  <div
                    ref={listRef}
                    className="max-h-[calc(280*var(--desktop-px-unit))] overflow-y-auto overscroll-contain p-1.5"
                  >
                    {filtered.length === 0 ? (
                      <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                        {pt.none}
                      </p>
                    ) : (
                      <div>
                        {filtered.map((c, index) => {
                          const isSelected = c.iso2 === country.iso2;
                          const isActive = index === activeIndex;
                          return (
                            <button
                              key={c.iso2}
                              type="button"
                              role="option"
                              data-idx={index}
                              aria-selected={isSelected}
                              onClick={() => selectCountry(c.iso2)}
                              onMouseEnter={() => setActiveIndex(index)}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left text-sm transition-colors duration-100",
                                isActive ? "bg-primary/8" : "bg-transparent",
                                isSelected && "font-semibold",
                              )}
                            >
                              <FlagImage
                                iso2={c.iso2}
                                className="h-4 w-6 shrink-0 rounded-[calc(3*var(--desktop-px-unit))] object-cover shadow-sm"
                              />
                              <span className="flex-1 truncate text-ink">{cn2(c.iso2, c.name)}</span>
                              <span className="tabular-nums text-xs text-muted-foreground">
                                +{c.dialCode}
                              </span>
                              {isSelected && <Check className="h-4 w-4 shrink-0 text-primary" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </PopoverContent>

          <input
            id={id}
            ref={inputRef}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-label={pt.number}
            value={inputValue}
            onChange={handlePhoneValueChange}
            readOnly={!ready}
            aria-busy={status === "detecting" || undefined}
            onFocus={() => {
              if (status === "unknown") setOpen(true);
            }}
            placeholder={
              ready
                ? formatExample(country.iso2, dialCode)
                : status === "detecting"
                  ? pt.detecting
                  : pt.chooseFirst
            }
            className="w-full min-w-0 bg-transparent px-3.5 text-sm text-ink outline-none placeholder:text-muted-foreground/70"
          />
        </div>
      </PopoverAnchor>
    </Popover>
  );
}

function formatExample(iso2: string, dialCode: string): string {
  try {
    const t = new AsYouType(iso2.toUpperCase() as CountryCode);
    getCountryCallingCode(iso2.toUpperCase() as CountryCode);
    t.input(`+${dialCode}1001234567`);
    const out = t.getNumber()?.formatInternational();
    if (!out) return "00 000 0000";
    return out.replace(new RegExp(`^\\+${dialCode}\\s*`), "").replace(/\d/g, "0");
  } catch {
    return "00 000 0000";
  }
}
