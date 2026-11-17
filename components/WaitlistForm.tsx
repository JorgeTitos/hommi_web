"use client";
import { useEffect, useId, useRef, useState } from "react";
import { waitlist as copy } from "@/content/landing";
import { getUtm, track } from "@/lib/analytics";

export const HERO_INPUT_ID = "waitlist-hero-email";

type Status = "idle" | "sending" | "success" | "duplicate" | "invalid" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Formulario de lista de espera (hero y CTA final): email + botón amarillo.
 * Estados: carga en el botón, éxito (sustituye al formulario) y error bajo el campo, sin mover nada.
 */
export function WaitlistForm({ source, inputId, variant }: { source: "hero" | "final_cta"; inputId?: string; variant: "hero" | "cta" }) {
  const hero = variant === "hero";
  const autoId = useId();
  const id = inputId ?? `waitlist-${autoId}`;
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const started = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const note = hero ? copy.heroNote : copy.ctaNote;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { track("waitlist_viewed", { source }); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [source]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const honeypot = (new FormData(e.currentTarget).get("website") as string) || "";
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) { setStatus("invalid"); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: string };
      if (data.status === "ok") { track("waitlist_submitted", { source, ...getUtm() }); setStatus("success"); }
      else if (data.status === "duplicate") { track("waitlist_duplicate", { source }); setStatus("duplicate"); }
      else if (data.status === "invalid") setStatus("invalid");
      else { track("waitlist_error", { source }); setStatus("error"); }
    } catch {
      track("waitlist_error", { source });
      setStatus("error");
    }
  }

  if (status === "success" || status === "duplicate") {
    return (
      <div ref={wrapRef} role="status" className="flex min-h-[85px] w-full items-center gap-3">
        <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cta">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p className="text-[19px] leading-[30px] font-medium text-ink">{status === "success" ? copy.success : copy.duplicate}</p>
      </div>
    );
  }

  const sending = status === "sending";
  const invalid = status === "invalid";
  const message = invalid ? copy.invalid : status === "error" ? copy.error : note;
  return (
    <div ref={wrapRef} className="w-full">
      <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-2 lg:flex-row lg:items-center">
        <label htmlFor={id} className="sr-only">{copy.label}</label>
        <input
          id={id}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={copy.placeholder}
          value={email}
          aria-invalid={invalid}
          aria-describedby={`${id}-help`}
          onFocus={() => { if (!started.current) { started.current = true; track("waitlist_started", { source }); } }}
          onChange={(e) => { setEmail(e.target.value); if (status !== "idle") setStatus("idle"); }}
          className={`h-[52px] w-full rounded-[14px] border-[1.5px] bg-white px-4 text-[16px] text-ink placeholder:text-ink-muted ${hero ? "lg:w-[340px]" : "lg:w-[254px]"} ${invalid ? "border-danger" : hero ? "border-line-strong" : "border-line"}`}
        />
        {/* Honeypot: invisible para personas y para el teclado; los bots lo rellenan */}
        <div className="sr-only-hp" aria-hidden="true">
          <label>No rellenar<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button
          type="submit"
          disabled={sending}
          className={`inline-flex items-center justify-center gap-2 rounded-[14px] bg-cta px-6 text-[16px] leading-[22px] font-semibold whitespace-nowrap text-ink transition-[filter,opacity] duration-200 hover:brightness-95 disabled:cursor-wait disabled:opacity-80 ${hero ? "h-[52px] lg:h-12" : "h-12"}`}
        >
          {sending && <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />}
          {sending ? copy.sending : copy.button}
        </button>
      </form>
      <p
        id={`${id}-help`}
        role={invalid || status === "error" ? "alert" : undefined}
        className={`mt-3 text-[13px] leading-[18px] lg:text-[14px] lg:leading-[21px] ${invalid || status === "error" ? "text-danger" : hero ? "text-ink-muted" : "text-ink"} ${hero ? "" : "text-center lg:text-left"}`}
      >
        {message}
      </p>
    </div>
  );
}
