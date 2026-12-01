import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Menu, X, Star, ChevronRight } from "lucide-react";

import { Logo } from "./Logo";
import { whatsappUrl } from "@/config/companyFacts";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { NAV, LANGUAGES } from "./header/nav-data";
import { BRANDS_LIST } from "@/lib/brands-data";
import { LanguageSelector } from "./header/LanguageSelector";
import { BrandMark, BrandsMegaDropdown } from "./header/BrandsMegaDropdown";
import { ProductsMegaDropdown } from "./header/ProductsMegaDropdown";
import { MobileProductsAccordion } from "./header/MobileProductsAccordion";
import { SearchField } from "./header/SearchField";
import { switchLocale, useLocale, useLocalizeHref, useT } from "@/lib/i18n";

// Same rule as the footer: only WhatsApp has a verified official destination.
// LinkedIn / Facebook pointed at the generic network homepages, so they are
// hidden until the official company profile URLs are supplied.
const HEADER_SOCIALS = [
  { label: "WhatsApp", href: whatsappUrl(), Icon: WhatsAppIcon, hoverColor: "#25D366" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const t = useT();
  const locale = useLocale();
  const lh = useLocalizeHref();

  const isHome = pathname === "/";

  // Keyboard users close the mobile menu with Escape; focus goes back to the
  // menu button so they are not dropped at the top of the page.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (!href.startsWith("/")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  // The search bar is fluid: it starts at the navigation's left edge and ends
  // at the same right padding as the utility row (language + social icons),
  // so no fixed width is used anywhere.

  // Global floating actions (mounted in __root) sit above the header's
  // stacking layer, so they hide themselves while the mobile menu is open.
  useEffect(() => {
    document.documentElement.classList.toggle("af-menu-open", open);
    return () => document.documentElement.classList.remove("af-menu-open");
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-[var(--lovable-toolbar-offset,0px)] z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-[0_8px_30px_-16px_rgba(0,0,0,0.16)] lg:bg-white/90 lg:backdrop-blur-xl"
            : "bg-white"
        }`}
      >
        {/* One continuous grid: full-height branding panel + stacked rows */}
        <div className="mx-auto flex max-w-[100rem] items-stretch">
          {/* Left branding panel — spans utility + nav + search rows */}
          <Link
            to="/"
            aria-label={t.header.homeAria}
            className="flex w-[calc(148*var(--desktop-px-unit))] shrink-0 items-center justify-center self-stretch px-2 md:w-[calc(190*var(--desktop-px-unit))] md:px-3 xl:w-[calc(232*var(--desktop-px-unit))] xl:px-4"
          >
            {/* The logo always sits directly on the navigation surface — no card,
                no border, no white plate — so the header background shows through
                its transparent areas in both scroll states. */}
            <span className="flex h-full w-full items-center justify-center">
              <Logo size="header" />
            </span>
          </Link>

          {/* Right column — everything begins immediately after the panel */}
          <div className="flex min-w-0 flex-1 flex-col">
            {/* Row 1 — utility bar */}
            <div className="flex h-[calc(56*var(--desktop-px-unit))] items-center gap-4 pr-4 sm:h-[calc(60*var(--desktop-px-unit))] xl:h-[calc(38*var(--desktop-px-unit))] xl:border-b xl:border-border/50 lg:pr-8">
              <div className="ml-auto hidden shrink-0 items-center gap-[calc(20*var(--desktop-px-unit))] lg:flex">
                <LanguageSelector />

                <div className="flex items-center gap-[calc(16*var(--desktop-px-unit))]">
                  {HEADER_SOCIALS.map(({ label, href, Icon, hoverColor }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-foreground/60 transition-all duration-200 hover:-translate-y-0.5"
                      onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                    >
                      <Icon className="h-[calc(18*var(--desktop-px-unit))] w-[calc(18*var(--desktop-px-unit))]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile controls */}
              <div className="ml-auto flex items-center gap-1.5 xl:hidden">
                {!isHome && (
                  <button
                    aria-label={t.common.search}
                    onClick={() => setMobileSearch((v) => !v)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-primary hover:text-primary md:hidden"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                )}
                <button
                  ref={menuButtonRef}
                  type="button"
                  aria-label={t.header.menu}
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  onClick={() => setOpen((v) => !v)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border"
                >
                  {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>

            {/* Row 2 — navigation, aligned to the panel edge */}
            <nav className="hidden xl:block">
              <div className="flex h-[calc(58*var(--desktop-px-unit))] items-center pl-[calc(18*var(--desktop-px-unit))] pr-8 min-[1440px]:gap-[calc(4*var(--desktop-px-unit))]">
                {NAV.map((item) => {
                  const active = isActive(item.href);
                  const isContact = item.id === "contact";
                  const isCatalog = item.id === "catalog";
                  const baseColor = isContact
                    ? "text-primary hover:text-primary-dark"
                    : isCatalog
                      ? "text-nav-catalog hover:text-nav-catalog-hover"
                    : active
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary";
                  const weight = isContact ? "font-bold" : "font-semibold";
                  return (
                    <div key={item.id} className="group relative flex items-center">
                      <a
                        href={lh(item.href)}
                        className={`flex items-center gap-1 whitespace-nowrap px-[calc(7*var(--desktop-px-unit))] py-2 text-[calc(15*var(--desktop-px-unit))] min-[1440px]:px-[calc(13*var(--desktop-px-unit))] leading-6 tracking-[0.0125em] transition-colors ${weight} ${baseColor}`}
                        aria-current={active ? "page" : undefined}
                      >
                        {t.nav[item.id]}

                        {item.dropdown && (
                          <ChevronDown className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:rotate-180" />
                        )}
                        <span
                          className={`absolute inset-x-2 bottom-1 h-0.5 min-[1440px]:inset-x-4 rounded-full bg-primary transition-transform duration-300 ${
                            active ? "scale-x-100" : "origin-left scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </a>

                      {item.dropdown && item.id === "brands" && <BrandsMegaDropdown />}
                      {item.id === "products" && <ProductsMegaDropdown />}

                      {item.dropdown &&
                        item.id !== "brands" &&
                        item.id !== "products" && (
                          <div className="pointer-events-none absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 pt-1 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
                            <div className="translate-y-1 rounded-2xl border border-border/70 bg-white p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] transition-transform duration-200 group-hover:translate-y-0">
                              {item.dropdown.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={lh(sub.href)}
                                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent hover:text-primary"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  );
                })}
              </div>
            </nav>

            {/* Row 3 — global search (homepage): fluid, aligned with the nav */}
            {isHome && (
              <div className="hidden border-t border-border/50 xl:block">
                <div className="flex items-center py-[calc(10*var(--desktop-px-unit))] pl-[calc(18*var(--desktop-px-unit))] pr-8">
                  <div className="w-full min-w-0">
                    <SearchField />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Search row — tablet & mobile (homepage) */}
        {isHome && (
          <div className="border-t border-border/50 xl:hidden">
            <div className="mx-auto max-w-[100rem] px-6 py-3 lg:px-10">
              <SearchField />
            </div>
          </div>
        )}
      </div>

      {/* Mobile search drawer */}
      <AnimatePresence>
        {mobileSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-white md:hidden"
          >
            <div className="mx-auto max-w-[100rem] px-6 py-3">
              <SearchField floating={false} onNavigate={() => setMobileSearch(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.header.menu}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-white xl:hidden"
          >
            <div className="mx-auto max-w-[100rem] px-6 py-2 lg:px-10">
              {NAV.filter((item) => item.id !== "brands").map((item) => {
                const active = isActive(item.href);
                if (item.id === "products") {
                  return (
                    <MobileProductsAccordion
                      key={item.id}
                      active={active}
                      onNavigate={() => setOpen(false)}
                    />
                  );
                }
                return (
                  <a
                    key={item.id}
                    href={lh(item.href)}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block border-b border-border/60 py-2.5 text-[calc(16*var(--desktop-px-unit))] transition-colors last:border-0 ${
                      item.id === "contact"
                        ? "font-bold text-primary hover:text-primary-dark"
                        : item.id === "catalog"
                          ? "font-medium text-nav-catalog hover:text-nav-catalog-hover"
                          : `font-medium ${active ? "text-primary" : "text-foreground/80 hover:text-primary"}`
                    }`}
                  >
                    {t.nav[item.id]}
                  </a>
                );
              })}

              {/* All Brands ��� collapsible accordion, closed by default */}
              <div className="border-b border-border/60 last:border-0">
                <button
                  type="button"
                  onClick={() => setMobileBrandsOpen((v) => !v)}
                  aria-expanded={mobileBrandsOpen}
                  aria-controls="mobile-brands-panel"
                  className="flex w-full items-center justify-between gap-2 py-2.5 text-left text-[calc(16*var(--desktop-px-unit))] font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary" fill="currentColor" strokeWidth={2.25} />
                    {t.header.allBrands}
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 opacity-60 transition-transform ${mobileBrandsOpen ? "rotate-90" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileBrandsOpen && (
                    <motion.div
                      id="mobile-brands-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-2 pb-3 pt-1">
                        <a
                          href={lh("/brands")}
                          onClick={() => setOpen(false)}
                          className="col-span-2 flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 text-[calc(13*var(--desktop-px-unit))] font-semibold text-foreground/80 transition-colors hover:border-primary/60 hover:text-primary"
                        >
                          <Star
                            className="h-4 w-4 text-primary"
                            fill="currentColor"
                            strokeWidth={2.25}
                          />
                          {t.header.viewAllBrands}
                        </a>
                        {BRANDS_LIST.map((b) => (
                          <a
                            key={b.name}
                            href={lh(b.href)}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 transition-colors hover:border-primary/60"
                          >
                            <BrandMark item={b} />
                            <span
                              className="font-display text-[calc(13*var(--desktop-px-unit))] font-extrabold leading-tight tracking-tight"
                              style={{ color: b.color }}
                            >
                              {b.name}
                              {b.sub && (
                                <span className="ml-1 text-[calc(9*var(--desktop-px-unit))] uppercase opacity-75">
                                  {b.sub}
                                </span>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile language selector */}
              <div className="mt-4 border-t border-border/60 pt-4">
                <div className="mb-2 text-[calc(11*var(--desktop-px-unit))] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {t.language.label}
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.language.choose}>
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      lang={l.code}
                      aria-pressed={l.code === locale}
                      onClick={() => switchLocale(l.code)}
                      className={`inline-flex min-h-[calc(48*var(--desktop-px-unit))] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary ${
                        l.code === locale ? "border-primary text-primary" : "border-border text-foreground/80"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {HEADER_SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex h-12 w-12 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
                <Link
                  to="/contact"
                  hash="contact-form"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[calc(48*var(--desktop-px-unit))] items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
                >
                  {t.common.requestQuote}
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
