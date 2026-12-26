"use client";

import Image from "next/image";
import { ArrowUpRight, AlertCircle, Pause, Play, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type ProductShot = {
  src: string;
  width: number;
  height: number;
};

export type ProductScene = {
  label: string;
  title: string;
  text: string;
  alt: string;
  shots: readonly ProductShot[];
  href?: string;
  link?: string;
  warning?: boolean;
};

type DemoCopy = { screenLabel: string; pause: string; play: string };

function subscribeToMotion(change: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}
const motion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProductDemo({
  scenes,
  copy,
  variant,
  label,
}: {
  scenes: readonly ProductScene[];
  copy: DemoCopy;
  variant: "hero" | "teams";
  label: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [focused, setFocused] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    motion,
    () => false,
  );
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = root.current;
    if (!target) return;
    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(
          ([entry]) => setInView(entry.isIntersecting),
          { threshold: 0.25 },
        );
    observer?.observe(target);
    const visibility = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (
      paused ||
      reducedMotion ||
      !inView ||
      interacting ||
      focused ||
      !documentVisible
    )
      return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % scenes.length),
      variant === "hero" ? 6000 : 7000,
    );
    return () => window.clearInterval(timer);
  }, [
    paused,
    reducedMotion,
    inView,
    interacting,
    focused,
    documentVisible,
    scenes.length,
    variant,
  ]);

  const select = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  return (
    <div
      ref={root}
      className={`ps-demo ps-demo--${variant}`}
      data-home-reveal={variant === "teams" ? "teams" : undefined}
      role="region"
      aria-label={label}
      onPointerEnter={() => setInteracting(true)}
      onPointerLeave={() => setInteracting(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div className="ps-demo-controls">
        <div className="ps-demo-options" aria-label={label}>
          {scenes.map((scene, i) => (
            <button
              key={scene.label}
              type="button"
              aria-pressed={active === i}
              aria-controls={`${variant}-scene-${i}`}
              onClick={() => select(i)}
            >
              {scene.label}
            </button>
          ))}
        </div>
        {!reducedMotion && (
          <button
            className="ps-demo-pause"
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? copy.play : copy.pause}
          >
            {paused ? (
              <Play size={15} aria-hidden="true" />
            ) : (
              <Pause size={15} aria-hidden="true" />
            )}
            {paused ? copy.play : copy.pause}
          </button>
        )}
      </div>
      <div
        className="ps-demo-display"
        aria-live={paused || reducedMotion ? "polite" : "off"}
      >
        <div className="ps-demo-windowbar">
          <span>ProcessSpark</span>
          <span>{copy.screenLabel}</span>
        </div>
        {scenes.map((scene, i) => (
          <div
            key={scene.label}
            id={`${variant}-scene-${i}`}
            className="ps-demo-scene"
            data-inactive={active !== i ? "" : undefined}
            aria-hidden={active !== i}
            inert={active !== i}
          >
            <div
              className={`ps-demo-art ${scene.shots.length > 1 ? "ps-demo-art--layered" : ""}`}
            >
              {scene.shots.map((shot, j) => (
                <Image
                  key={shot.src}
                  {...shot}
                  alt={j === 0 ? scene.alt : ""}
                  className={`ps-demo-shot ps-demo-shot--${j}`}
                  sizes="(max-width: 800px) 90vw, 50vw"
                  loading={variant === "hero" && i === 0 ? "eager" : "lazy"}
                  unoptimized
                />
              ))}
            </div>
            <div className="ps-demo-caption">
              <span
                className={`ps-status ${scene.warning ? "ps-status--warn" : ""}`}
              >
                {scene.warning ? (
                  <AlertCircle size={23} aria-hidden="true" />
                ) : (
                  <Sparkles size={23} aria-hidden="true" />
                )}
              </span>
              <div>
                <p className="ps-demo-title">{scene.title}</p>
                <p>{scene.text}</p>
                {scene.href && scene.link && (
                  <a className="ps-link" href={scene.href}>
                    {scene.link} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
