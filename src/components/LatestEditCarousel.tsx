"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatMoney } from "@/lib/price";
import type { CardData } from "./ProductCard";

const CARD_SIZES = "(min-width: 640px) 48vw, 92vw";

export type LatestEditItem = Omit<CardData, "price"> & {
  price?: CardData["price"] | null;
  detail?: string;
};

export default function LatestEditCarousel({ products }: { products: LatestEditItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const reducedMotionRef = useRef(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(products.length > 1);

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

  const scrollByGroup = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>(".latest-card");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : track.clientWidth * 0.6;
    track.scrollBy({
      left: direction * step,
      behavior: reducedMotionRef.current ? "auto" : "smooth",
    });
  };

  if (products.length === 0) return null;

  return (
    <section className="latest-edit" aria-labelledby="latest-edit-title">
      <div className="latest-edit-head">
        <h2 id="latest-edit-title" className="title">The Latest Edit</h2>
        <p className="latest-edit-sub">A considered selection of our latest creations.</p>
      </div>

      <div className="latest-edit-stage">
        <button
          type="button"
          className="craft-arrow craft-arrow-prev"
          onClick={() => scrollByGroup(-1)}
          disabled={!canPrev}
          aria-label="Previous products"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11.5 3.75L6.25 9L11.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
          </svg>
        </button>

        <ul
          ref={trackRef}
          className="latest-edit-track"
          aria-label="Latest creations"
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
          {products.map((p, idx) => {
            const external = p.href.startsWith("http");
            const Anchor = external ? "a" : Link;
            return (
              <li key={`${idx}-${p.href}`} className="latest-card">
                <Anchor href={p.href} className="latest-card-link">
                  <span className={`latest-card-media${p.image2 ? " has-alt" : ""}`}>
                      {p.image ? (
                        <>
                          <Image
                            src={p.image.src}
                            alt={p.image.alt}
                            fill
                            sizes={CARD_SIZES}
                            priority={idx < 2}
                            className="latest-card-img"
                          />
                          {p.image2 && (
                            <Image
                              src={p.image2.src}
                              alt=""
                              fill
                              sizes={CARD_SIZES}
                              className="latest-card-img latest-card-img-alt"
                            />
                          )}
                        </>
                      ) : (
                        <span className="card-noimg">Image coming soon</span>
                      )}
                      <span className="latest-card-info">
                        <span className="latest-card-title">{p.title}</span>
                        {p.detail && <span className="latest-card-detail">{p.detail}</span>}
                        {p.price && <span className="latest-card-price">{formatMoney(p.price.amount, p.price.currencyCode)}</span>}
                      </span>
                    </span>
                </Anchor>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="craft-arrow craft-arrow-next"
          onClick={() => scrollByGroup(1)}
          disabled={!canNext}
          aria-label="Next products"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M6.5 3.75L11.75 9L6.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
          </svg>
        </button>
      </div>
    </section>
  );
}
