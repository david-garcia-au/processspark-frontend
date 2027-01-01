"use client";
import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, ArrowUpRight, Check, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  defaultCategoryValue,
  type CategoryId,
} from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
type Status = "idle" | "sending" | "sent" | "error";

type ProcessBriefProps = {
  /** Locale of the page. Sent with the brief so the reply uses the same language. */
  lang: Locale;
  copy: Dictionary["contact"]["form"];
  /** Address shown in the error message. */
  email: string;
  /** Preselects this category (a product page passes its own). */
  defaultCategory?: CategoryId;
  /** Replaces the topic list. `value` is what the team reads, in English. */
  topics?: { value: string; label: string }[];
  /** Landing-page form: name, email, company and one line. The category is sent as a hidden field. */
  compact?: boolean;
  /** Landing form without the free-text box: this text is sent as the message. */
  processDefault?: string;
  /** Replaces the submit button label. */
  submitLabel?: string;
};

export function ProcessBrief({
  lang,
  copy,
  email,
  defaultCategory,
  topics,
  compact = false,
  processDefault,
  submitLabel,
}: ProcessBriefProps) {
  const defaultValue =
    categories.find((item) => item.id === defaultCategory)?.value ??
    defaultCategoryValue;
  const [status, setStatus] = useState<Status>("idle");
  const [thanksOpen, setThanksOpen] = useState(false);
  useEffect(() => {
    if (!thanksOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThanksOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [thanksOpen]);
  async function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          category: data.get("category"),
          process: data.get("process"),
          website: data.get("website"),
          lang,
          // Path only: no search terms or advert tracking codes.
          page: window.location.pathname,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
      setThanksOpen(true);
    } catch {
      setStatus("error");
      setThanksOpen(true);
    }
  }
  return (
    <form
      className="brief-form"
      onSubmit={submitBrief}
      onChange={() => setStatus((x) => (x === "sending" ? x : "idle"))}
    >
      {compact ? null : (
        <div className="form-heading">
          <span className="eyebrow">{copy.eyebrow}</span>
          <ArrowUpRight size={23} />
        </div>
      )}
      <div className="form-row">
        <label>
          {copy.name.label}
          <input
            name="name"
            autoComplete="name"
            required
            placeholder={copy.name.placeholder}
            maxLength={120}
          />
        </label>
        <label>
          {copy.email.label}
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={copy.email.placeholder}
            maxLength={254}
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          {copy.company.label}
          <input
            name="company"
            autoComplete="organization"
            required
            placeholder={copy.company.placeholder}
            maxLength={160}
          />
        </label>
        {compact ? (
          <input type="hidden" name="category" value={defaultValue} />
        ) : (
          <label>
            {copy.category.label}
            <select name="category" defaultValue={topics ? topics[0].value : defaultValue}>
              {(topics ?? categories.map(({ id, value }) => ({ value, label: copy.category.options[id] }))).map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {processDefault ? (
        <input type="hidden" name="process" value={processDefault} />
      ) : (
        <label>
          {copy.process.label}
          <textarea
            name="process"
            required
            rows={compact ? 3 : 4}
            maxLength={1200}
            placeholder={copy.process.placeholder}
          />
        </label>
      )}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: -9999,
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label>
          {copy.honeypotLabel}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Button
        type="submit"
        data-action="send"
        disabled={status === "sending"}
        className="button-primary form-submit"
      >
        {status === "sending" ? copy.sending : (submitLabel ?? copy.submit)}{" "}
        <ArrowUpRight size={17} />
      </Button>
      {compact ? null : (
        <a
          href={lang === "pt-br" ? "/guias/apresentacao.pdf" : "/downloads/processspark-overview.pdf"}
          download="ProcessSpark-overview.pdf"
          className="download-brief"
        >
          <Download size={14} /> {copy.pdf}
        </a>
      )}
      <p className="form-status" role="status" aria-live="polite">
        {status === "sending" && copy.statusSending}
        {status === "sent" && (
          <>
            <Check size={16} /> {copy.statusSent}
          </>
        )}
        {status === "error" && (
          <span>
            {copy.statusError.before}{" "}
            <a href={`mailto:${email}`}>{email}</a>
            {copy.statusError.after}
          </span>
        )}
      </p>
      {thanksOpen
        ? createPortal(
            <div
              className="thanks-overlay"
              onClick={() => setThanksOpen(false)}
            >
              <div
                className="thanks-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="thanks-text"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="thanks-close"
                  aria-label="Close"
                  onClick={() => setThanksOpen(false)}
                >
                  <X size={18} />
                </button>
                {status === "error" ? (
                  <>
                    <span className="thanks-check thanks-check-error">
                      <AlertTriangle size={26} />
                    </span>
                    <p id="thanks-text">
                      {copy.statusError.before}{" "}
                      <a href={`mailto:${email}`}>{email}</a>
                      {copy.statusError.after}
                    </p>
                  </>
                ) : (
                  <>
                    <span className="thanks-check">
                      <Check size={26} />
                    </span>
                    <p id="thanks-text">{copy.statusSent}</p>
                  </>
                )}
              </div>
            </div>,
            document.body,
          )
        : null}
    </form>
  );
}
