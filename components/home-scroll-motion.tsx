"use client";

import { useEffect } from "react";

/** One-time image reveals. Native scrolling never drives transforms. */
export function HomeScrollMotion() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main.home-redesign [data-home-reveal]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    // Do not hide anything already visible, including when restoring scroll.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-home-motion", "revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -12% 0px" });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.setAttribute("data-home-motion", "pending");
      observer.observe(target);
    }
    const clear = () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-home-motion"));
    };
    const change = () => { if (preference.matches) clear(); };
    preference.addEventListener("change", change);
    return () => {
      clear();
      preference.removeEventListener("change", change);
    };
  }, []);
  return null;
}
