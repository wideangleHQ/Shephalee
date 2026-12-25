"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { HeroSlide } from "@/lib/homepage";

const SLIDE_INTERVAL_MS = 5000;

export default function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reducedMotionRef = useRef(false);

  const stopTimer = useCallback(() => {
    if (!timerRef.current) return;
    clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const startTimer = useCallback(() => {
    if (slides.length <= 1 || reducedMotionRef.current || document.hidden) return;
    stopTimer();
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
  }, [slides.length, stopTimer]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (slides.length <= 1 || reducedMotionRef.current) return;

    const onVisibility = () => {
      if (document.hidden) stopTimer();
      else startTimer();
    };

    startTimer();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [slides.length, startTimer, stopTimer]);

  const goTo = (delta: -1 | 1) => {
    setActive((prev) => (prev + delta + slides.length) % slides.length);
    startTimer();
  };

  return (
    <div className="hero-media">
      {slides.map((slide, idx) => {
        const isFirst = idx === 0;
        const isCurrent = idx === active;
        const { props: desktop } = getImageProps({
          src: slide.desktop,
          alt: slide.alt,
          fill: true,
          sizes: "100vw",
          priority: isFirst,
          quality: 85,
        });
        const { props: mobile } = getImageProps({
          src: slide.mobile,
          alt: slide.alt,
          fill: true,
          sizes: "100vw",
          priority: isFirst,
          quality: 85,
        });

        return (
          <div key={slide.id} className={`hero-slide${isCurrent ? " is-active" : ""}`} aria-hidden={!isCurrent}>
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktop.srcSet} sizes="100vw" />
              <img
                {...mobile}
                alt={slide.alt}
                className="hero-slide-img"
                style={
                  {
                    "--pos-mobile": slide.mobilePos ?? "50% 35%",
                    "--pos-desktop": slide.desktopPos ?? "50% 45%",
                  } as CSSProperties
                }
              />
            </picture>
            <Link href={slide.href} className="hero-explore text-link" tabIndex={isCurrent ? undefined : -1}>
              {slide.ctaLabel}
            </Link>
          </div>
        );
      })}

      {slides.length > 1 && (
        <>
          <button type="button" className="hero-arrow hero-arrow-prev" onClick={() => goTo(-1)} aria-label="Previous banner">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M14 4.5L7.5 11L14 17.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
            </svg>
          </button>
          <button type="button" className="hero-arrow hero-arrow-next" onClick={() => goTo(1)} aria-label="Next banner">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M8 4.5L14.5 11L8 17.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
