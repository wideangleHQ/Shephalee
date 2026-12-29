"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades top-level page sections in once as they enter the viewport. Sections already on screen are left alone,
// and nothing is hidden unless this script runs (the hiding rule is scoped to html.js-reveal).
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sections = [...document.querySelectorAll<HTMLElement>("main > section, main > footer")].filter(
      (el) => !el.dataset.reveal && el.getBoundingClientRect().top > window.innerHeight,
    );
    if (!sections.length) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-revealed");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of sections) {
      el.dataset.reveal = "";
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
