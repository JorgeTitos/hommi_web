"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cookies } from "@/content/landing";
import { getConsent, setConsent } from "@/lib/consent";

/** Banner sencillo: "Aceptar" y "Rechazar" con el mismo peso visual. */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // se decide tras el montaje (localStorage no existe en el servidor)
    const t = window.setTimeout(() => setOpen(getConsent() === null), 0);
    // la página de cookies puede reabrir la elección
    const reopen = () => setOpen(true);
    window.addEventListener("hommi:cookie-settings", reopen);
    return () => { window.clearTimeout(t); window.removeEventListener("hommi:cookie-settings", reopen); };
  }, []);
  if (!open) return null;

  function choose(v: "accepted" | "rejected") { setConsent(v); setOpen(false); }

  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-[560px] rounded-[var(--radius-lg)] bg-card p-5 md:left-auto md:right-6 md:bottom-6 md:mx-0" style={{ boxShadow: "var(--shadow-card)", border: "1px solid var(--line)" }}>
      <p className="t-small mt-0 mb-4 text-ink-soft">
        {cookies.text}{" "}
        <Link href={cookies.moreLink.href} className="underline underline-offset-2 hover:text-ink">{cookies.moreLink.label}</Link>.
      </p>
      <div className="flex gap-3">
        <button type="button" className="hg-btn hg-btn--secondary hg-btn--sm flex-1" onClick={() => choose("rejected")}>{cookies.reject}</button>
        <button type="button" className="hg-btn hg-btn--secondary hg-btn--sm flex-1" onClick={() => choose("accepted")}>{cookies.accept}</button>
      </div>
    </div>
  );
}
