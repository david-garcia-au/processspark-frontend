"use client";

import { useEffect } from "react";

/**
 * Reveal only screenshot surfaces once as they enter the viewport.
 * Images are always visible by default: no hydration, observer or reduced
 * motion support is required to see or use the page.
 */
export function HomeScrollMotion() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const main = document.querySelector("main.home-redesign");
    if (!main) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-home-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    main.querySelectorAll("[data-home-reveal]").forEach((element) => {
      if (!element.hasAttribute("data-home-revealed")) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
