<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Global floating actions (Newsletter, Team, Quote, WhatsApp) mount once in src/routes/__root.tsx and re-measure the current page footer on each route change — per-page mounts made them vanish off the homepage.
- Catalog Library data lives in src/lib/catalog-library.ts, independent of products.ts, with manufacturers normalised via the existing taxonomy — listings must never imply AbuFarha sells the product.
- Every public form saves through submitLead (src/lib/leads.functions.ts) into the leads table with a honeypot and per-IP rate limit, and shows success only after the server confirms — fake timeouts let enquiries vanish silently.
- Product PDFs flow into the Catalog Library automatically, keyed by document URL (never title) and linked back to every listing that attaches them; hand-added entries stay in MANUAL_CATALOGS and win on URL clashes — keeps one PDF one entry without manual sync.
- JSON-LD script bodies are serialised with safeJsonLd (src/lib/seo.ts), never raw JSON.stringify — URL-derived text could otherwise close the script tag.
- Contact details, site URL and company name are read from COMPANY / telHref / whatsappUrl in src/config/companyFacts.ts; SITE_URL falls back to COMPANY.website — copies had already drifted apart.
- Visitor country comes only from geoService.detectCountry() (src/lib/services/geoService.ts, api.country.is, session-cached); forms pass their Country field to PhoneField via the country prop, and PhoneField shows a neutral state (no dial code) until a country is known — one detector, never a guessed code.
- Header search (header/SearchField.tsx) builds its index on demand from the existing data modules via src/lib/site-search.ts, loaded with a dynamic import on first use — no separate search store, results always link to existing pages, and other pages don't pay the bundle cost.
- Floating actions hide while the mobile menu is open via html.af-menu-open (toggled by Header.tsx, styled in styles.css) — they sit above the header's stacking layer and covered the menu.
- Fade-in images rendered on the server must also check img.complete on mount, not only onLoad — the load event fires before hydration and the image stays invisible.
- Languages: English at existing URLs, French/Spanish under /fr and /es via the router rewrite in src/lib/i18n/router-rewrite.ts (no route files moved) — English SEO and links stay unchanged.
- Interface text lives in src/lib/i18n/messages/{en,fr,es}.ts (large page namespaces in messages/pages/<page>.{en,fr,es}.ts, spread into those files); fr/es are typed as en's shape and i18n.test.ts checks completeness — an English change can't silently break the other languages. Plain <a href> internal links use useLocalizeHref(); <Link> is prefixed automatically.
- Language choice order: saved manual choice (localStorage af-lang) → country (geoService, FRENCH/SPANISH_COUNTRIES in src/lib/i18n/detect.ts) → browser → English; a URL already under /fr or /es is never overridden.
- /fr and /es pages carry robots noindex (root head) until fully translated and browser-checked; a finished route's head() adds translatedPageLinks/translatedPageRobots (src/lib/i18n/seo.ts) for self-canonical, hreflang and index. Finished paths are listed once in TRANSLATED_PATHS (same file), which also feeds /fr and /es sitemap entries — avoids indexing mixed-language pages and keeps sitemap and head in sync.
- Data-module text (products, programs, map pins…) is translated by overlays in the message files keyed by the English item's id or option value, empty in en; components merge them, and submitted form values stay English — data files and lead records stay single-language. overlays.test.ts checks coverage; scripts/i18n-rendered-audit.py checks rendered pages.
- The related-knowledge block (ExploreRelatedKnowledge) renders only in English until Knowledge Center articles are translated — otherwise /fr and /es pages list English article titles.
- Page dictionaries may hold position-aligned lists (servicesPage, afterSalesPage) when the component owns only icons/images; overlays.test.ts checks every language has the same lengths — simpler than id-keyed overlays for inline component copy.
- First-screen content (page heading, header image, first slide, first row of cards) never starts hidden: use `initial={false}` / `<AnimatePresence initial={false}>` — opacity-0 until hydration pushed LCP to 4–6 s.
- Small slider dots and similar controls keep a 24×24 hit area (inner span carries the visual) — WCAG 2.2 target size.
