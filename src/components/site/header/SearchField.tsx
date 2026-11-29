import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { Search, Loader2 } from "lucide-react";
import type { SearchItem } from "@/lib/site-search";

type SearchModule = typeof import("@/lib/site-search");

// The index is built from the site's own data the first time anyone searches,
// then reused by every search field on the page.
let modulePromise: Promise<{ mod: SearchModule; index: SearchItem[] }> | null = null;
function loadSearch() {
  modulePromise ??= import("@/lib/site-search").then((mod) => ({ mod, index: mod.buildSearchIndex() }));
  return modulePromise;
}

export function SearchField({
  floating = true,
  onNavigate,
}: {
  /** false renders results in the page flow (for containers that clip overflow). */
  floating?: boolean;
  onNavigate?: () => void;
} = {}) {
  const router = useRouter();
  const uid = useId();
  const listId = `${uid}-results`;
  const wrapRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [searched, setSearched] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  const runSearch = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      setResults([]);
      setSearched("");
      return [];
    }
    setLoading(true);
    const { mod, index } = await loadSearch();
    const found = mod.searchSite(index, trimmed);
    setResults(found);
    setSearched(trimmed);
    setLoading(false);
    return found;
  };

  // Live results as the visitor types.
  useEffect(() => {
    let cancelled = false;
    const t = window.setTimeout(() => {
      if (cancelled) return;
      void runSearch(query).then(() => {
        if (!cancelled) setActiveIdx(-1);
      });
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const go = (item: SearchItem) => {
    setOpen(false);
    inputRef.current?.blur();
    onNavigate?.();
    void router.navigate({ href: item.href });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(true);
    // Enter / search button: open the highlighted result, otherwise the best match.
    const found = searched === query.trim() ? results : await runSearch(query);
    const pick = found[activeIdx] ?? found[0];
    if (pick) go(pick);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((i) => (results.length ? (i + 1) % results.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (results.length ? (i <= 0 ? results.length - 1 : i - 1) : -1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIdx(-1);
    }
  };

  const showPanel = open && query.trim().length > 0;
  const activeId = activeIdx >= 0 ? `${uid}-opt-${activeIdx}` : undefined;

  return (
    <form ref={wrapRef} role="search" onSubmit={onSubmit} className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[calc(18*var(--desktop-px-unit))] w-[calc(18*var(--desktop-px-unit))] -translate-y-1/2 text-primary/70" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => {
          void loadSearch();
          if (query.trim()) setOpen(true);
        }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        placeholder="Search products, brands or categories..."
        aria-label="Search products, brands or categories"
        className="h-12 w-full rounded-full border-[calc(1.5*var(--desktop-px-unit))] border-primary/45 bg-white pl-10 pr-14 text-[calc(13*var(--desktop-px-unit))] text-foreground shadow-[0_4px_20px_-10px_rgba(229,57,53,0.18)] outline-none transition-all placeholder:text-muted-foreground/80 hover:border-primary/70 focus:border-primary focus:shadow-[0_0_0_4px_rgba(229,57,53,0.12)] [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
      </button>

      {showPanel && (
        <div
          className={`${floating ? "absolute inset-x-0 top-full z-[60] mt-2" : "mt-2"} overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3)]`}
        >
          {results.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Search results" className="max-h-[min(26rem,60vh)] overflow-y-auto py-1.5">
              {results.map((r, i) => (
                <li
                  key={`${r.kind}-${r.href}`}
                  id={`${uid}-opt-${i}`}
                  role="option"
                  aria-selected={i === activeIdx}
                >
                  <a
                    href={r.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(r);
                    }}
                    onMouseEnter={() => setActiveIdx(i)}
                    className={`grid min-h-12 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3.5 py-2 text-left transition-colors ${
                      i === activeIdx ? "bg-accent" : "hover:bg-accent"
                    }`}
                  >
                    {r.image ? (
                      <img src={r.image} alt="" loading="lazy" decoding="async" className="h-10 w-12 shrink-0 rounded-md bg-secondary object-cover" />
                    ) : (
                      <span aria-hidden className="grid h-10 w-12 shrink-0 place-items-center rounded-md bg-secondary text-primary/70">
                        <Search className="h-4 w-4" />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-foreground">{r.title}</span>
                      {r.subtitle && (
                        <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>
                      )}
                    </span>
                    <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-foreground/70">
                      {r.kind}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div id={listId} role="status" className="px-4 py-4 text-sm">
              {loading || searched !== query.trim() ? (
                <span className="text-muted-foreground">Searching…</span>
              ) : (
                <>
                  <p className="font-semibold text-foreground">No results for “{searched}”</p>
                  <p className="mt-1 text-muted-foreground">
                    Try a product name, manufacturer or model, such as “MRI”, “Philips” or “FD20”.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </form>
  );
}
