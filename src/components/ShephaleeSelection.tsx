"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { formatMoney } from "@/lib/price";
import { SELECTION_TABS, type SelectionItem } from "@/lib/selection";
import AddToBag from "./AddToBag";
import WishlistButton from "./WishlistButton";

const SIZES = "(min-width: 1024px) 23vw, (min-width: 600px) 31vw, 48vw";

export default function ShephaleeSelection({ items, viewAllHref }: { items: SelectionItem[]; viewAllHref: string }) {
  // Only categories that actually have products get a tab.
  const tabs = useMemo(
    () => SELECTION_TABS.filter((t) => t.id === "all" || items.some((i) => i.kind === t.id)),
    [items],
  );
  const [active, setActive] = useState<string>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const trackRef = useRef<HTMLUListElement>(null);
  const reducedMotionRef = useRef(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  // "All" interleaves categories so the slider opens on a varied mix rather than eight sarees.
  const visible = useMemo(() => {
    if (active !== "all") return items.filter((i) => i.kind === active);
    const groups = tabs.slice(1).map((t) => items.filter((i) => i.kind === t.id));
    const out: SelectionItem[] = [];
    for (let n = 0; out.length < 8 && n < 8; n++) for (const g of groups) if (g[n] && out.length < 8) out.push(g[n]);
    return out;
  }, [active, items, tabs]);

  const updateArrowState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const prev = track.scrollLeft > 4;
    const next = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
    setCanPrev((p) => (p === prev ? p : prev));
    setCanNext((n) => (n === next ? n : next));
  }, []);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = trackRef.current;
    if (!track) return;

    updateArrowState();

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateArrowState);
    };
    const onResize = () => updateArrowState();

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [updateArrowState]);

  // A new tab opens back at the start of its own slide rather than keeping the previous tab's scroll offset.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    updateArrowState();
  }, [active, updateArrowState]);

  const scrollByGroup = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>(".sel-card");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 16 : track.clientWidth * 0.6;
    track.scrollBy({ left: direction * step, behavior: reducedMotionRef.current ? "auto" : "smooth" });
  };

  if (!items.length) return null;

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + tabs.length) % tabs.length;
    setActive(tabs[n].id);
    tabRefs.current[n]?.focus();
  };

  return (
    <section className="section section-tight sel" aria-labelledby="sel-title">
      <header className="sel-head">
        <h2 id="sel-title" className="title">The Shephalee Selection</h2>
        <p className="sel-sub">Exceptional creations, thoughtfully selected.</p>
        <p className="sel-intro">Curated pieces that bring together craftsmanship, elegance and everyday luxury.</p>
      </header>

      <div className="sel-tabs-wrap">
        <div className="sel-tabs" role="tablist" aria-label="Product categories">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`sel-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active === t.id}
              aria-controls="sel-panel"
              tabIndex={active === t.id ? 0 : -1}
              className="sel-tab"
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div id="sel-panel" role="tabpanel" aria-labelledby={`sel-tab-${active}`} key={active} className="sel-panel">
        <div className="sel-stage">
          <button
            type="button"
            className="craft-arrow craft-arrow-prev"
            onClick={() => scrollByGroup(-1)}
            disabled={!canPrev}
            aria-label="Previous creations"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11.5 3.75L6.25 9L11.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
            </svg>
          </button>

          <ul
            ref={trackRef}
            className="sel-track"
            aria-label="Selected creations"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollByGroup(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollByGroup(-1);
              }
            }}
          >
            {visible.map((p, i) => (
              <li key={p.id} className="sel-card">
                <Link href={p.href} className="sel-link">
                  <span className="sel-media">
                    <Image
                      src={p.image.url}
                      alt={p.image.alt}
                      fill
                      sizes={SIZES}
                      loading={i < 4 ? "eager" : "lazy"}
                      className="sel-img"
                    />
                  </span>
                  <span className="sel-name">{p.title}</span>
                  <span className="sel-price">{formatMoney(p.price.amount, p.price.currencyCode)}</span>
                </Link>
                <WishlistButton id={p.id} title={p.title} className="sel-wish" icon />
                <AddToBag title={p.title} href={p.href} variantId={p.variantId} />
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="craft-arrow craft-arrow-next"
            onClick={() => scrollByGroup(1)}
            disabled={!canNext}
            aria-label="Next creations"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M6.5 3.75L11.75 9L6.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
            </svg>
          </button>
        </div>
      </div>

      <div className="sel-more">
        <Link className="text-link" href={viewAllHref}>View all</Link>
      </div>
    </section>
  );
}
