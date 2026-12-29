"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const OPEN = "filters:open";
const CLOSE = "filters:close";
const DESKTOP = "(min-width: 1024px)";

export function SortSelect({ options, value }: { options: { id: string; label: string }[]; value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (
    <label className="sort">
      <span>Sort by</span>
      <select
        value={value}
        onChange={(e) => {
          const next = new URLSearchParams(params);
          next.set("sort", e.target.value);
          next.delete("limit");
          router.push(`${pathname}?${next}`, { scroll: false });
        }}
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

// Mobile/tablet trigger for the filter drawer; hidden on desktop where the sidebar is always visible.
export function FilterToggle({ count }: { count: number }) {
  return (
    <button type="button" className="btn filter-toggle" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2 4h12M4.5 8h7M7 12h2" stroke="currentColor" strokeWidth="1.25" />
      </svg>
      Filter{count > 0 && <span className="filter-toggle-count"> ({count})</span>}
    </button>
  );
}

// Desktop: a compact sticky sidebar. Below 1024px: a full-height drawer with focus handling and Escape to close.
export function FilterPanel({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const show = () => {
      if (matchMedia(DESKTOP).matches) return;
      opener.current = document.activeElement;
      setOpen(true);
    };
    const hide = () => setOpen(false);
    window.addEventListener(OPEN, show);
    window.addEventListener(CLOSE, hide);
    const mq = matchMedia(DESKTOP);
    mq.addEventListener("change", hide);
    return () => {
      window.removeEventListener(OPEN, show);
      window.removeEventListener(CLOSE, hide);
      mq.removeEventListener("change", hide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      // Keep focus inside the drawer while it is open.
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, summary");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      const back = opener.current instanceof HTMLElement && opener.current !== document.body ? opener.current : null;
      (back ?? document.querySelector<HTMLElement>(".filter-toggle"))?.focus();
    };
  }, [open]);

  return (
    <>
      <div
        ref={panel}
        className={`filters${open ? " is-open" : ""}`}
        id="filters"
        {...(open ? { role: "dialog", "aria-modal": true, "aria-labelledby": "filters-title" } : {})}
      >
        <div className="filters-head">
          <h2 id="filters-title">Filter{count > 0 && ` (${count})`}</h2>
          <button ref={closeBtn} type="button" className="filters-close" onClick={() => setOpen(false)} aria-label="Close filters">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </div>
        {children}
      </div>
      {open && <div className="filters-scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
    </>
  );
}

// Submits filters as a client navigation (no full reload). On desktop a checkbox change applies at once;
// in the mobile drawer changes wait for "Apply".
export function FilterForm({ path, children, className }: { path: string; children: ReactNode; className?: string }) {
  const router = useRouter();
  const apply = (form: HTMLFormElement) => {
    const next = new URLSearchParams();
    for (const [k, v] of new FormData(form)) if (typeof v === "string" && v !== "") next.append(k, v);
    window.dispatchEvent(new Event(CLOSE));
    router.push(`${path}?${next}`, { scroll: false });
  };
  return (
    <form
      method="get"
      action={path}
      className={className}
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        apply(e.currentTarget);
      }}
      onChange={(e) => {
        const t = e.target as EventTarget;
        if (t instanceof HTMLInputElement && t.type === "checkbox" && matchMedia(DESKTOP).matches) apply(e.currentTarget);
      }}
    >
      {children}
    </form>
  );
}

// Debounced catalogue search against Shopify; keeps category, filters and a search-compatible sort in the URL.
export function ListingSearch({ path, initial, placeholder }: { path: string; initial: string; placeholder: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [value, setValue] = useState(initial);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => setValue(initial), [initial]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (q: string) => {
    const next = new URLSearchParams(params);
    const term = q.trim().slice(0, 100);
    if (term) next.set("q", term);
    else next.delete("q");
    next.delete("limit");
    // Shopify search orders by relevance or price only.
    if (term && ["newest", "title-asc"].includes(next.get("sort") ?? "")) next.delete("sort");
    if (term === initial.trim()) return;
    router.replace(`${path}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  return (
    <form
      role="search"
      className="listing-search"
      action={path}
      onSubmit={(e) => {
        e.preventDefault();
        clearTimeout(timer.current);
        go(value);
      }}
    >
      <label htmlFor="listing-q" className="sr-only">Search creations</label>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.25" />
        <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      </svg>
      <input
        id="listing-q"
        name="q"
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        onChange={(e) => {
          setValue(e.target.value);
          clearTimeout(timer.current);
          const q = e.target.value;
          timer.current = setTimeout(() => go(q), 400);
        }}
      />
      {value && (
        <button
          type="button"
          className="listing-search-clear"
          aria-label="Clear search"
          onClick={() => {
            setValue("");
            clearTimeout(timer.current);
            go("");
          }}
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      )}
    </form>
  );
}
