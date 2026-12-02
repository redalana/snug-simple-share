import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

import { defaultCountries, parseCountry, FlagImage } from "react-international-phone";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PhoneField } from "@/components/site/PhoneField";
import { PRODUCTS } from "@/lib/products";
import { onOpenQuoteModal, emitQuoteModalState, type QuoteContext } from "@/lib/quote-modal";
import { submitLead } from "@/lib/leads.functions";
import { geoService } from "@/lib/services/geoService";
import { countryNameIn, leadFailureText, useLocale, useLocalizeHref, useT } from "@/lib/i18n";

const COUNTRIES = defaultCountries.map(parseCountry).sort((a, b) => a.name.localeCompare(b.name));

const INTERESTS = [
  "Cath Lab",
  "MRI",
  "CT",
  "PET/CT",
  "X-Ray",
  "C-Arm",
  "Mammography",
  "Ultrasound",
  "Operating Room",
  "Turnkey Project",
  "Other",
];

const PROFILES = ["Hospital", "Distributor", "Doctor", "Government", "Other"] as const;

/** The organization field adapts its label/placeholder to the selected profile. */
const ORG_FIELD: Record<string, { label: string; placeholder: string }> = {
  Hospital: { label: "Hospital Name", placeholder: "Hospital name" },
  Distributor: { label: "Company Name", placeholder: "Company name" },
  Doctor: { label: "Clinic / Hospital", placeholder: "Clinic or hospital name" },
  Government: { label: "Organization Name", placeholder: "Organization name" },
  Other: { label: "Organization", placeholder: "Organization name" },
};

type Contact = "whatsapp" | "email";


// Maps the "I'm Interested In" category to product category names in PRODUCTS.
const INTEREST_TO_CATEGORY: Record<string, string[]> = {
  "Cath Lab": ["Cath Lab Systems"],
  MRI: ["MRI Scanners"],
  CT: ["CT Scanners"],
  "PET/CT": ["PET/CT Scanners"],
  "X-Ray": ["X-Ray"],
  "C-Arm": ["C-Arm"],
  Mammography: ["Mammography"],
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [ctx, setCtx] = useState<QuoteContext>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // form state
  const [name, setName] = useState("");
  const [profile, setProfile] = useState<string>("");
  const [org, setOrg] = useState("");
  const [country, setCountry] = useState("");
  const countryPicked = useRef(false);
  const [city, setCity] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<string>("");
  const [product, setProduct] = useState("");
  const m = useT();
  const q = m.quote;
  const locale = useLocale();
  const localize = useLocalizeHref();
  const cname = (iso2: string, name: string) => countryNameIn(locale, iso2, name);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState<Contact>("email");

  // touched state for inline validation
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const markTouched = (k: string) => setTouched((t) => ({ ...t, [k]: true }));

  // popovers
  const [countryQuery, setCountryQuery] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [interestOpen, setInterestOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState("");


  const navigate = useNavigate();
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return onOpenQuoteModal((c) => {
      // Remember the control that opened the dialog so focus can return to it
      // on close (the dialog has no Radix Trigger to restore focus to).
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setCtx(c);
      setProduct(c.productName ?? "");
      setOpen(true);
    });
  }, []);

  // Prefill Country from the shared IP lookup; never override a manual pick.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    geoService.detectCountry().then(({ iso2 }) => {
      if (cancelled || countryPicked.current || !iso2) return;
      if (COUNTRIES.some((c) => c.iso2 === iso2)) setCountry((prev) => prev || iso2);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  // Broadcast state so floating chrome hides while modal is open.
  useEffect(() => {
    emitQuoteModalState(open);
  }, [open]);

  const filteredCountries = useMemo(() => {
    const qq = countryQuery.trim().toLowerCase();
    if (!qq) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(qq) ||
        cname(c.iso2, c.name).toLowerCase().includes(qq) ||
        c.iso2.includes(qq) ||
        c.dialCode.includes(qq),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryQuery]);

  const productPool = useMemo(() => {
    const cats = INTEREST_TO_CATEGORY[interest];
    if (!interest) return PRODUCTS;
    if (!cats) return [];
    return PRODUCTS.filter((p) =>
      cats.some((c) => p.category.toLowerCase().includes(c.toLowerCase())),
    );
  }, [interest]);

  const productMatches = useMemo(() => {
    const q = product.trim().toLowerCase();
    if (!q) return productPool.slice(0, 8);
    return productPool
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [product, productPool]);

  const activeCountry = COUNTRIES.find((c) => c.iso2 === country);

  const emailValid = EMAIL_RE.test(email.trim());
  const phoneValid = phone.replace(/\D/g, "").length >= 7;
  const orgField = ORG_FIELD[profile] ?? {
    label: q.orgDefault[0],
    placeholder: q.orgDefault[1],
  };
  const orgText = q.orgFields[profile];
  const orgLabel = orgText?.[0] ?? orgField.label;
  const orgPlaceholder = orgText?.[1] ?? orgField.placeholder;
  const isValid =
    name.trim().length >= 2 &&
    !!profile &&
    org.trim().length >= 2 &&
    !!activeCountry &&
    phoneValid &&
    emailValid &&
    !!interest &&
    consent;


  const showError = (k: string, cond: boolean) => touched[k] && cond;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid || submitting || success) return;
    setSubmitting(true);
    try {
      const result = await submitLead({
        data: {
          source: "quote",
          fullName: name.trim(),
          email: email.trim(),
          phone,
          customerProfile: profile,
          organization: org.trim(),
          country: activeCountry?.name ?? "",
          city,
          department,
          interest,
          product: product.trim(),
          preferredContact: contact,
          message: [message.trim(), ctx.source ? `Opened from: ${ctx.source}` : ""]
            .filter(Boolean)
            .join("\n\n")
            .slice(0, 2000),
          consent: true,
          pagePath: typeof window !== "undefined" ? window.location.pathname : "",
          botField,
        },
      });
      if (!result.ok) {
        setSubmitting(false);
        toast.error(leadFailureText(m, result.reason));
        return;
      }
    } catch {
      setSubmitting(false);
      toast.error(q.error);
      return;
    }
    setSubmitting(false);
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 1100));
    setOpen(false);
    navigate({ to: "/thank-you", search: { source: "quote" } as never });
  };


  const resetOnClose = (o: boolean) => {
    setOpen(o);
    if (!o) {
      setInterest("");
      setProfile("");
      setCity("");
      setDepartment("");


      setPhone("");
      setContact("email");
      setTouched({});
      setSuccess(false);
      setSubmitting(false);
      setConsent(false);
      setBotField("");
    }
  };

  const fieldLabel =
    "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/75";
  const inputBase =
    "h-12 w-full rounded-xl border bg-background px-4 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/55 focus:border-primary focus:ring-4 focus:ring-primary/12";
  const inputOk = "border-border/80 hover:border-border";
  const inputBad = "border-destructive/70 focus:border-destructive focus:ring-destructive/15";
  const fieldInput = (bad?: boolean) => `${inputBase} ${bad ? inputBad : inputOk}`;
  const errText = "mt-1 text-[11px] font-medium text-destructive";

  return (
    <Dialog open={open} onOpenChange={resetOnClose}>
      <DialogContent
        onCloseAutoFocus={(e) => {
          const opener = openerRef.current;
          if (opener && opener.isConnected) {
            e.preventDefault();
            opener.focus();
          }
        }}
        className="flex max-h-[94dvh] w-[calc(100vw-1rem)] max-w-[900px] flex-col overflow-hidden rounded-[16px] border border-border/60 bg-background p-0 shadow-[0_50px_120px_-30px_rgba(15,23,42,0.4)] sm:w-[calc(100vw-2rem)] sm:rounded-[20px]">
        {/* HEADER */}
        <div className="relative shrink-0 border-b border-border/60 px-5 pb-4 pt-5 sm:px-9 sm:pb-5 sm:pt-6 sm:[@media(max-height:820px)]:pb-4 sm:[@media(max-height:820px)]:pt-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
            <FileText className="h-3 w-3" /> {q.badge}
          </div>
          <DialogTitle className="mt-3 font-display text-[22px] font-extrabold leading-tight tracking-tight text-foreground sm:text-[30px]">
            {q.title}
          </DialogTitle>
          <DialogDescription className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground sm:text-[13.5px]">
            {q.body}
          </DialogDescription>
        </div>

        <form
          onSubmit={onSubmit}
          aria-busy={submitting || success}
          className="relative min-h-0 flex-1 overflow-y-auto px-5 py-5 md:overflow-visible sm:px-9 sm:py-6 sm:[@media(max-height:820px)]:py-4"
        >
          <fieldset disabled={submitting || success} className="contents">
            <div className="grid grid-cols-1 gap-x-7 gap-y-4 md:grid-cols-2 [@media(max-height:800px)]:gap-y-3">
              {/* LEFT COLUMN — identity & contact */}
              <div className="space-y-4 [@media(max-height:800px)]:space-y-3">
                {/* Full Name — always rendered, never replaced. */}
                <div>
                  <label htmlFor="qm-name" className={fieldLabel}>
                    {q.fullName}
                  </label>
                  <input
                    id="qm-name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => markTouched("name")}
                    aria-invalid={showError("name", name.trim().length < 2)}
                    className={fieldInput(showError("name", name.trim().length < 2))}
                    placeholder={q.namePh}
                  />
                  {showError("name", name.trim().length < 2) && (
                    <p className={errText}>{q.errName}</p>
                  )}
                </div>

                <div>
                  <span className={fieldLabel}>{q.iAm}</span>
                  <Popover open={profileOpen} onOpenChange={setProfileOpen}>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        onClick={() => markTouched("profile")}
                        className={`${fieldInput(showError("profile", !profile))} flex items-center justify-between text-left`}
                        aria-haspopup="listbox"
                        aria-label={q.orgType}
                      >
                        <span className={profile ? "text-foreground" : "text-muted-foreground/60"}>
                          {profile ? (q.profiles[profile] ?? profile) : q.orgTypePh}
                        </span>
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="w-[--radix-popover-trigger-width] p-1 animate-in fade-in-0 zoom-in-95"
                    >
                      <ul role="listbox" className="max-h-72 overflow-y-auto">
                        {PROFILES.map((p) => (
                          <li key={p}>
                            <button
                              type="button"
                              onClick={() => {
                                setProfile(p);
                                setProfileOpen(false);
                              }}
                              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-secondary"
                            >
                              {q.profiles[p] ?? p}
                              {p === profile && <Check className="h-4 w-4 text-primary" />}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </PopoverContent>
                  </Popover>
                  {showError("profile", !profile) && (
                    <p className={errText}>{q.errProfile}</p>
                  )}
                </div>

                {/* Organization — only the label/placeholder changes with profile. */}
                <div>
                  <label htmlFor="qm-org" className={fieldLabel}>
                    {orgLabel} *
                  </label>
                  <input
                    id="qm-org"
                    name="organization"
                    autoComplete="organization"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    onBlur={() => markTouched("org")}
                    aria-invalid={showError("org", org.trim().length < 2)}
                    className={fieldInput(showError("org", org.trim().length < 2))}
                    placeholder={orgPlaceholder}
                  />
                  {showError("org", org.trim().length < 2) && (
                    <p className={errText}>{q.errOrg}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qm-department" className={fieldLabel}>
                    {q.department}
                  </label>
                  <input
                    id="qm-department"
                    name="department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={fieldInput(false)}
                    placeholder={q.departmentPh}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 [@media(max-height:800px)]:gap-3">
                  <div className="min-w-0">
                    <span className={fieldLabel}>{q.country}</span>
                    <Popover open={countryOpen} onOpenChange={setCountryOpen}>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className={`${fieldInput(false)} flex items-center justify-between gap-2 text-left`}
                          aria-haspopup="listbox"
                          aria-label={q.selectCountry}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {activeCountry ? (
                              <>
                                <FlagImage
                                  iso2={activeCountry.iso2}
                                  style={{ width: 22, height: 22 }}
                                />
                                <span className="truncate text-sm font-medium">
                                  {cname(activeCountry.iso2, activeCountry.name)}
                                </span>
                              </>
                            ) : (
                              <span className="truncate text-sm text-muted-foreground">
                                {q.selectCountry}
                              </span>
                            )}
                          </span>
                          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        align="start"
                        className="w-[--radix-popover-trigger-width] p-0 animate-in fade-in-0 zoom-in-95"
                      >
                        <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
                          <Search className="h-4 w-4 text-muted-foreground" />
                          <input
                            autoFocus
                            value={countryQuery}
                            onChange={(e) => setCountryQuery(e.target.value)}
                            placeholder={q.searchCountry}
                            aria-label={q.searchCountry}
                            className="h-8 flex-1 bg-transparent text-sm outline-none"
                          />
                        </div>
                        <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
                          {filteredCountries.map((c) => (
                            <li key={c.iso2}>
                              <button
                                type="button"
                                onClick={() => {
                                  countryPicked.current = true;
                                  setCountry(c.iso2);
                                  setCountryOpen(false);
                                  setCountryQuery("");
                                }}
                                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors hover:bg-secondary"
                              >
                                <FlagImage iso2={c.iso2} style={{ width: 20, height: 20 }} />
                                <span className="flex-1">{cname(c.iso2, c.name)}</span>
                                <span className="text-xs text-muted-foreground">+{c.dialCode}</span>
                                {c.iso2 === country && <Check className="h-4 w-4 text-primary" />}
                              </button>
                            </li>
                          ))}
                          {filteredCountries.length === 0 && (
                            <li className="px-3 py-4 text-center text-xs text-muted-foreground">
                              {q.noMatches}
                            </li>
                          )}
                        </ul>
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="qm-city" className={fieldLabel}>
                      {q.city}
                    </label>
                    <input
                      id="qm-city"
                      name="city"
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={fieldInput(false)}
                      placeholder={q.cityPh}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN — location, interest & message */}
              <div className="flex flex-col gap-4 [@media(max-height:800px)]:gap-3">

                <div>
                  <span className={fieldLabel}>{q.interested}</span>
                  <Popover open={interestOpen} onOpenChange={setInterestOpen}>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        onClick={() => markTouched("interest")}
                        className={`${fieldInput(showError("interest", !interest))} flex items-center justify-between text-left`}
                        aria-haspopup="listbox"
                        aria-label={q.interestAria}
                      >
                        <span className={interest ? "text-foreground" : "text-muted-foreground/60"}>
                          {interest ? (q.interests[interest] ?? interest) : q.interestPh}
                        </span>
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="w-[--radix-popover-trigger-width] p-1 animate-in fade-in-0 zoom-in-95"
                    >
                      <ul role="listbox" className="max-h-72 overflow-y-auto">
                        {INTERESTS.map((i) => (
                          <li key={i}>
                            <button
                              type="button"
                              onClick={() => {
                                if (i !== interest) setProduct("");
                                setInterest(i);
                                setInterestOpen(false);
                              }}
                              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-secondary"
                            >
                              {q.interests[i] ?? i}
                              {i === interest && <Check className="h-4 w-4 text-primary" />}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </PopoverContent>
                  </Popover>
                  {showError("interest", !interest) && (
                    <p className={errText}>{q.errInterest}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qm-product" className={fieldLabel}>
                    {q.product}
                  </label>
                  <Popover
                    open={productOpen && productMatches.length > 0}
                    onOpenChange={setProductOpen}
                  >
                    <PopoverTrigger asChild>
                      <input
                        id="qm-product"
                        value={product}
                        onChange={(e) => {
                          setProduct(e.target.value);
                          setProductOpen(true);
                        }}
                        onFocus={() => setProductOpen(true)}
                        autoComplete="off"
                        className={fieldInput(false)}
                        placeholder={q.productPh}
                      />
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      onOpenAutoFocus={(e) => e.preventDefault()}
                      className="w-[--radix-popover-trigger-width] p-1 animate-in fade-in-0 zoom-in-95"
                    >
                      <ul role="listbox" className="max-h-64 overflow-y-auto">
                        {productMatches.map((p) => (
                          <li key={p.slug}>
                            <button
                              type="button"
                              onClick={() => {
                                setProduct(p.name);
                                setProductOpen(false);
                              }}
                              className="flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-secondary"
                            >
                              <img
                                src={p.image}
                                alt=""
                                className="h-9 w-12 shrink-0 rounded-md object-cover"
                                loading="lazy"
                                decoding="async"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold text-foreground">
                                  {p.name}
                                </span>
                                <span className="block truncate text-[11px] text-muted-foreground">
                                  {p.brand} �� {p.category}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <label htmlFor="qm-email" className={fieldLabel}>
                    {q.email}
                  </label>
                  <input
                    id="qm-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => markTouched("email")}
                    aria-invalid={showError("email", !emailValid)}
                    className={fieldInput(showError("email", !emailValid))}
                    placeholder={q.emailPh}
                  />
                  {showError("email", !emailValid) && (
                    <p className={errText}>{q.errEmail}</p>
                  )}
                </div>

                <div>
                  <span className={fieldLabel}>{q.phone}</span>
                  <PhoneField
                    value={phone}
                    country={country || undefined}
                    onChange={(v) => {
                      setPhone(v);
                      if (!touched.phone) markTouched("phone");
                    }}
                    className="[&_input]:h-12 [&_input]:rounded-xl [&_input]:text-sm"
                  />
                  {showError("phone", !phoneValid) && (
                    <p className={errText}>{q.errPhone}</p>
                  )}
                </div>


                <div className="flex min-h-0 flex-1 flex-col">
                  <label htmlFor="qm-message" className={fieldLabel}>
                    {q.message}
                  </label>
                  <textarea
                    id="qm-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full flex-1 resize-y rounded-xl border border-border/80 bg-background p-4 text-sm leading-relaxed text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/55 hover:border-border focus:border-primary focus:ring-4 focus:ring-primary/12 min-h-[clamp(84px,11vh,150px)]"
                    placeholder={q.messagePh}
                  />
                </div>

                <div>
                  <span className={fieldLabel}>{q.preferred}</span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
                        { id: "email", label: m.contactForm.email, icon: Mail },
                      ] as { id: Contact; label: string; icon: typeof Mail }[]
                    ).map((opt) => {
                      const active = contact === opt.id;
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setContact(opt.id)}
                          aria-pressed={active}
                          className={`relative flex h-12 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "border-primary bg-primary/8 text-primary shadow-[0_4px_14px_-6px_var(--primary)]"
                              : "border-border/80 bg-background text-foreground/70 hover:border-primary/40 hover:text-foreground"
                          }`}
                        >
                          <span
                            className={`grid h-4 w-4 place-items-center rounded-full border transition-all ${
                              active ? "border-primary bg-primary" : "border-border"
                            }`}
                            aria-hidden
                          >
                            {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                          </span>
                          <Icon className="h-4 w-4" />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>


            </div>

            {/* Spam honeypot — hidden from users and assistive technology. */}
            <div aria-hidden className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
              <label htmlFor="qm-company-website">Company website</label>
              <input
                id="qm-company-website"
                name="company-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={botField}
                onChange={(e) => setBotField(e.target.value)}
              />
            </div>

            {/* PRIVACY CONSENT */}
            <div className="mt-5 border-t border-border/60 pt-4 [@media(max-height:800px)]:mt-4 [@media(max-height:800px)]:pt-3">
              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[color:var(--primary)]"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  {q.consentA}{" "}
                  <a
                    href={localize("/privacy-policy")}
                    className="font-semibold text-primary hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {q.privacy}
                  </a>
                  . *
                </span>
              </label>
            </div>

            {/* TRUST STRIP */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 pt-0 [@media(max-height:800px)]:mt-3 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary/80" /> {q.secure}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary/80" /> {q.respond}
              </span>
            </div>


            {/* ACTIONS */}
            <div className="mt-4 flex flex-col-reverse items-stretch gap-3 [@media(max-height:800px)]:mt-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <X className="h-4 w-4" /> {q.cancel}
              </button>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.button
                  key={success ? "success" : submitting ? "sending" : "submit"}
                  type="submit"
                  disabled={submitting || success || !isValid}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold text-primary-foreground shadow-[0_16px_38px_-14px_var(--primary)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${
                    success
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 opacity-100"
                      : "bg-gradient-to-r from-primary to-primary-dark disabled:opacity-50"
                  }`}
                >
                  {success ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {q.sent}
                    </>
                  ) : submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      {q.submitting}
                    </>
                  ) : (
                    <>
                      {q.submit}
                      <FileText className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </AnimatePresence>
            </div>

            {ctx.productName && (
              <input type="hidden" name="context_product" value={ctx.productName} />
            )}
            {ctx.source && <input type="hidden" name="context_source" value={ctx.source} />}
          </fieldset>

          {/* SUCCESS OVERLAY */}
          <AnimatePresence>
            {success && (
              <motion.div
                key="success-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-background/85 backdrop-blur-sm"
                role="status"
                aria-live="polite"
              >
                <div className="flex max-w-md flex-col items-center px-6 text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_20px_45px_-12px_rgba(16,185,129,0.55)]"
                  >
                    <Check className="h-8 w-8" strokeWidth={3} />
                  </motion.div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-foreground">
                    {q.successTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {q.successBody}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </DialogContent>
    </Dialog>
  );
}
