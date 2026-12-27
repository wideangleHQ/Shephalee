"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type BenefitItem = {
  id: string;
  path: string;
  title: string;
  text: string;
};

export default function BenefitsTrack({ items }: { items: BenefitItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    setActive((prev) => (prev === clamped ? prev : clamped));
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncActive);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncActive, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  const goTo = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: idx * track.clientWidth,
      behavior: reduced ? "auto" : "smooth",
    });
    setActive(idx);
  };

  return (
    <>
      <ul ref={trackRef} className="benefits-track">
        {items.map((b) => (
          <li key={b.id}>
            <svg viewBox="0 0 256 256" width="34" height="34" fill="currentColor" aria-hidden="true" focusable="false">
              <path d={b.path} />
            </svg>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ul>
      <div className="benefits-dots" role="tablist" aria-label="Service highlights">
        {items.map((b, idx) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`View ${b.title}`}
            className={`benefits-dot${idx === active ? " is-active" : ""}`}
            onClick={() => goTo(idx)}
          />
        ))}
      </div>
    </>
  );
}
