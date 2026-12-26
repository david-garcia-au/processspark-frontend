"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ManufacturingPageCopy } from "@/lib/i18n/manufacturing-page";
import styles from "./manufacturing-page.module.css";

type ManufacturingTourProps = {
  copy: ManufacturingPageCopy["automation"];
};

export function ManufacturingTour({ copy }: ManufacturingTourProps) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setReducedMotion(motion.matches);
      if (motion.matches) setPlaying(false);
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);

    const target = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    if (target) observer.observe(target);

    const updateVisibility = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion || !inView || !documentVisible) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % copy.steps.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [copy.steps.length, documentVisible, inView, playing, reducedMotion]);

  const selectStep = (index: number) => {
    setActive(index);
    setPlaying(false);
  };

  return (
    <div
      className={`${styles.screenTour}${inView ? ` ${styles.inView}` : ""}`}
      ref={ref}
      role="group"
      aria-label={copy.tourLabel}
    >
      <div className={styles.tourViewport}>
        {copy.steps.map((step, index) => (
          <div
            className={`${styles.tourSlide}${active === index ? ` ${styles.activeSlide}` : ""}`}
            key={step.label}
            aria-hidden={active !== index}
          >
            <div className={styles.shotWrap}>
              <Image
                src={
                  index === 1
                    ? "/images/manufacturing/ProcessSpark_AI_classification.jpg"
                    : "/images/manufacturing/ProcessSpark_AI_workflow.jpg"
                }
                alt={step.alt}
                fill
                sizes="(max-width: 840px) 100vw, 50vw"
              />
              <span
                className={`${styles.focusOutline} ${styles[`outline${index + 1}`]}`}
                aria-hidden="true"
              />
              <span className={styles.tourLabel}>
                <span className={styles.blueDot} aria-hidden="true" />
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.tourBottom}>
        <div className={styles.tourTabs} role="group" aria-label={copy.tourLabel}>
          {copy.steps.map((step, index) => (
            <button
              className={active === index ? styles.activeTab : undefined}
              type="button"
              key={step.label}
              aria-pressed={active === index}
              onClick={() => selectStep(index)}
            >
              {copy.tabs[index]}
            </button>
          ))}
        </div>
        <button
          className={styles.tourPlay}
          type="button"
          aria-label={playing ? copy.pause : copy.play}
          onClick={() => setPlaying((current) => !current)}
        >
          {playing ? copy.pause : copy.play}
        </button>
      </div>
      <span className={styles.captureNote}>{copy.capture}</span>
    </div>
  );
}

type AnimatedArtProps = {
  children: ReactNode;
  className: string;
  label: string;
};

export function AnimatedArt({ children, className, label }: AnimatedArtProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className}${inView ? ` ${styles.inView}` : ""}`}
      role="group"
      aria-label={label}
    >
      {children}
    </div>
  );
}
