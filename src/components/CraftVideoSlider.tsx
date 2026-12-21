"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CraftVideo } from "@/lib/videos";

export default function CraftVideoSlider({ videos }: { videos: CraftVideo[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const visibleCardsRef = useRef<Set<number>>(new Set([0, 1, 2, 3]));
  const sectionInViewRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [readySet, setReadySet] = useState<Set<number>>(() => new Set([0, 1, 2, 3, 4]));
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(videos.length > 1);

  const updateArrowState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const prev = track.scrollLeft > 4;
    const next = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
    setCanPrev((p) => (p === prev ? p : prev));
    setCanNext((n) => (n === next ? n : next));
  }, []);

  // Play all visible cards in the carousel when the section is in view.
  const syncPlayback = useCallback(() => {
    videoRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (sectionInViewRef.current && !reducedMotionRef.current && visibleCardsRef.current.has(idx)) {
        const playPromise = el.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        el.pause();
      }
    });
  }, []);

  useEffect(() => {
    syncPlayback();
  }, [readySet, syncPlayback]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    updateArrowState();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        sectionInViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.2 },
    );
    sectionObserver.observe(section);

    const cardVisibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(idx)) continue;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            visibleCardsRef.current.add(idx);
          } else {
            visibleCardsRef.current.delete(idx);
          }
        }
        syncPlayback();
      },
      { root: track, threshold: [0, 0.35] },
    );

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        const toAdd: number[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(idx)) toAdd.push(idx);
          preloadObserver.unobserve(entry.target);
        }
        if (toAdd.length > 0) {
          setReadySet((prev) => {
            const next = new Set(prev);
            toAdd.forEach((i) => next.add(i));
            return next;
          });
        }
      },
      { root: track, rootMargin: "0px 320px 0px 320px", threshold: 0.01 },
    );

    cardRefs.current.forEach((card) => {
      if (card) {
        cardVisibilityObserver.observe(card);
        preloadObserver.observe(card);
      }
    });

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
      sectionObserver.disconnect();
      cardVisibilityObserver.disconnect();
      preloadObserver.disconnect();
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [syncPlayback, updateArrowState]);

  const scrollByGroup = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = cardRefs.current[0];
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : track.clientWidth * 0.25;
    const step = Math.max(cardWidth * 2, track.clientWidth * 0.55);
    track.scrollBy({
      left: direction * step,
      behavior: reducedMotionRef.current ? "auto" : "smooth",
    });
  };

  return (
    <section ref={sectionRef} className="craft-videos" aria-labelledby="craft-videos-title">
      <div className="craft-videos-head">
        <h2 id="craft-videos-title" className="title">A Closer Look at the Craft</h2>
        <p className="craft-videos-sub">Stories, details and moments behind every creation.</p>
      </div>

      <div className="craft-videos-stage">
        <button
          type="button"
          className="craft-arrow craft-arrow-prev"
          onClick={() => scrollByGroup(-1)}
          disabled={!canPrev}
          aria-label="Previous videos"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11.5 3.75L6.25 9L11.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
          </svg>
        </button>

        <div
          ref={trackRef}
          className="craft-videos-track"
          role="region"
          aria-label="Craftsmanship videos"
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
          {videos.map((v, idx) => {
            const isReady = readySet.has(idx);
            return (
              <article
                key={v.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-index={idx}
                className="craft-video-card"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={isReady ? `${v.src}#t=0.1` : undefined}
                  autoPlay={isReady}
                  muted
                  playsInline
                  loop
                  preload={isReady ? "auto" : "none"}
                  aria-label={v.label}
                  className="craft-video-media"
                  style={v.pos ? { objectPosition: v.pos } : undefined}
                  onCanPlay={(e) => {
                    if (sectionInViewRef.current && !reducedMotionRef.current && visibleCardsRef.current.has(idx)) {
                      e.currentTarget.play().catch(() => {});
                    }
                  }}
                />
              </article>
            );
          })}
        </div>

        <button
          type="button"
          className="craft-arrow craft-arrow-next"
          onClick={() => scrollByGroup(1)}
          disabled={!canNext}
          aria-label="Next videos"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M6.5 3.75L11.75 9L6.5 14.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
          </svg>
        </button>
      </div>
    </section>
  );
}
