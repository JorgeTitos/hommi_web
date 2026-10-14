"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { illustrations, waitlist as copy } from "@/content/landing";
import { getUtm, track } from "@/lib/analytics";

type Status = "idle" | "sending" | "success" | "duplicate" | "invalid" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Campo de lista de espera: un email y un botón. Se usa en el hero y en el CTA final. */
export function WaitlistInput({ source, inputId, tone = "paper", align = "left", note = "full" }: {
  source: "hero" | "final_cta"; inputId?: string; tone?: "paper" | "mantequilla"; align?: "left" | "center";
  /** "short": solo "Solo para avisarte…" (hero). "full": con el enlace a la política de privacidad (CTA final). */
  note?: "short" | "full";
}) {
  const center = align === "center";
  const mutedText = tone === "mantequilla" ? "text-on-mantequilla-soft" : "text-ink-muted";
  const autoId = useId();
  const id = inputId ?? `waitlist-${autoId}`;
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const started = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // waitlist_viewed: la primera vez que el campo entra en pantalla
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
    const ill = illustrations.casa;
    return (
      <div ref={wrapRef} role="status" className={`flex items-center gap-4 ${center ? "mx-auto max-w-[520px] justify-center" : ""} rounded-[var(--radius-lg)] bg-card p-4 sm:p-5`} style={{ boxShadow: "var(--shadow-card)" }}>
        <Image src={ill.src} width={ill.width} height={ill.height} alt="" className="h-16 w-auto shrink-0" />
        <p className="t-heading m-0 text-ink">{status === "success" ? copy.success : copy.duplicate}</p>
      </div>
    );
  }

  const sending = status === "sending";
  const invalid = status === "invalid";
  return (
    <div ref={wrapRef} className={`w-full max-w-[520px] ${center ? "mx-auto" : ""}`}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
        <div className={`hg-field w-full sm:w-[340px] sm:flex-none ${invalid ? "hg-field--error" : ""}`}>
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
          />
          {invalid && <p id={`${id}-help`} className="hg-field__help" role="alert">{copy.invalid}</p>}
        </div>
        {/* Honeypot: invisible para personas; los bots lo rellenan */}
        <div className="sr-only-hp" aria-hidden="true">
          <label>No rellenar<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" className="hg-btn hg-btn--rect" disabled={sending}>
          {sending ? copy.sending : copy.button}
        </button>
      </form>
      {status === "error" && <p role="alert" className={`mt-3 mb-0 text-[14px] leading-[21px] font-medium text-danger ${center ? "text-center" : ""}`}>{copy.error}</p>}
      {!invalid && <p id={`${id}-help`} className={`t-small mt-3 mb-0 ${mutedText} ${center ? "text-center" : ""}`}>
        {note === "short" ? copy.shortNote : (
          <>{copy.privacyNote}{" "}<Link href={copy.privacyLink.href} className="underline underline-offset-2 hover:text-ink">{copy.privacyLink.label}</Link>.</>
        )}
      </p>}
    </div>
  );
}
