"use client";

import { useEffect } from "react";

/**
 * Scroll-linked movement, not a one-shot entrance that may finish off-screen.
 * Read stable wrapper geometry, then apply compositor-friendly transforms to
 * their children. Content stays fully visible without JS or with reduced motion.
 */
export function HomeScrollMotion() {
  useEffect(() => {
    const main = document.querySelector("main.home-redesign");
    if (!main) return;

    const targets = Array.from(
      main.querySelectorAll<HTMLElement>("[data-home-reveal]"),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) return;
      const height = window.innerHeight;
      // Begin as the wrapper enters the lower edge of the screen and settle
      // before reaching the middle. Reading all geometry first avoids layout
      // thrashing while writing custom properties.
      const progress = targets.map((target) => {
        const top = target.getBoundingClientRect().top;
        const start = height * 0.96;
        const end = height * 0.38;
        return Math.max(0, Math.min(1, (start - top) / (start - end)));
      });
      targets.forEach((target, index) => {
        target.style.setProperty("--ps-scroll-progress", progress[index].toFixed(3));
      });
    };

    const schedule = () => {
      if (!reducedMotion.matches && !frame) {
        frame = window.requestAnimationFrame(update);
      }
    };
    const preferenceChanged = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        targets.forEach((target) => target.style.removeProperty("--ps-scroll-progress"));
      } else {
        schedule();
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", preferenceChanged);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", preferenceChanged);
      targets.forEach((target) => target.style.removeProperty("--ps-scroll-progress"));
    };
  }, []);

  return null;
}
