"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SiteLink } from "@/components/site-link";
import {
  clearRumCookies,
  consentReopenEvent,
  isRumLoaded,
  readConsent,
  serverConsent,
  subscribeConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";

type ConsentBannerProps = {
  lang: Locale;
  copy: Dictionary["consent"];
};

/**
 * One slim line at the bottom of the window. Non-modal: the page stays usable
 * behind it. Shown until the visitor chooses, and again from the footer "Cookie
 * settings" button. Accept and reject must stay equally prominent (AEPD cookie
 * guide), and the full cookie list is one link away.
 */
export function ConsentBanner({ lang, copy }: ConsentBannerProps) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    serverConsent,
  );
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const visible = consent === "none" || (reopened && consent !== "unknown");

  useEffect(() => {
    const reopen = () => {
      openerRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setReopened(true);
    };
    window.addEventListener(consentReopenEvent, reopen);
    return () => window.removeEventListener(consentReopenEvent, reopen);
  }, []);

  useEffect(() => {
    if (reopened) textRef.current?.focus();
  }, [reopened]);

  // Keep the page clear of the banner: body padding follows its height.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!visible || !banner) return;
    const root = document.documentElement;
    const update = () =>
      root.style.setProperty("--consent-height", `${banner.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-height");
    };
  }, [visible]);

  function choose(choice: ConsentChoice) {
    const wasLoaded = isRumLoaded();
    if (choice === "rejected") clearRumCookies();
    writeConsent(choice);
    // A loaded script cannot be unloaded, so a reload drops it.
    if (choice === "rejected" && wasLoaded) {
      window.location.reload();
      return;
    }
    setReopened(false);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener?.isConnected) opener.focus();
  }

  if (!visible) return null;
  return (
    <section
      ref={bannerRef}
      role="region"
      aria-label={copy.regionLabel}
      className="consent"
    >
      <div className="shell consent-inner">
        <p ref={textRef} tabIndex={-1}>
          {reopened && consent !== "none" && (
            <strong>{consent === "accepted" ? copy.currentAccepted : copy.currentRejected} </strong>
          )}
          {copy.text}{" "}
          <SiteLink href={`${localePath(lang, "/privacy")}#privacy-cookies`}>{copy.detailsLink}</SiteLink>
        </p>
        <div className="consent-actions">
          <button type="button" onClick={() => choose("rejected")}>{copy.reject}</button>
          <button type="button" onClick={() => choose("accepted")}>{copy.accept}</button>
        </div>
      </div>
    </section>
  );
}
