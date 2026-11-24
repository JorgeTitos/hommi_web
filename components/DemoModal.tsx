"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { demoModal as copy, isSegmentoId, type SectorValue, sectorFromSegmento, type SegmentoId } from "@/content/empresas";
import { track } from "@/lib/analytics";
import { useDemoModal } from "./DemoModalProvider";

const EASE = [0.22, 1, 0.36, 1] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,24}$/;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])';

type Step = 1 | 2 | "sent";
type Fields = { nombre: string; empresa: string; email: string; telefono: string };
type Errors = Partial<Record<"sectorOtro" | "nombre" | "empresa" | "email" | "telefono" | "consent", string>>;

function Radio({ on }: { on: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" className="shrink-0" fill="none">
      <circle cx="12" cy="12" r="10.25" stroke="currentColor" strokeWidth="1.5" className={on ? "text-ink" : "text-line-strong"} />
      {on && <circle cx="12" cy="12" r="5.5" fill="var(--ink)" />}
    </svg>
  );
}

function Field({ id, label, error, className = "", ...input }: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-[12px] leading-4 font-medium text-ink-muted">{label}</label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
        className={`min-h-14 w-full rounded-[14px] bg-white px-4 text-[16px] leading-6 text-ink placeholder:text-ink-muted focus:border-2 focus:px-[15px] ${error ? "border-2 border-danger px-[15px]" : "border border-line-strong focus:border-ink"}`}
      />
      {error && <p id={`${id}-error`} className="text-[13px] leading-[18px] text-danger">{error}</p>}
    </div>
  );
}

function PrimaryButton({ children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-4 whitespace-nowrap sm:px-6 text-[17px] leading-[22px] font-medium text-on-ink transition-colors duration-200 hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-45">
      {children}
    </button>
  );
}

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="max-[400px]:hidden"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function Dialog() {
  const { origin, closeDemo } = useDemoModal();
  const reduce = useReducedMotion();
  const titleId = useId();
  const uid = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  // Estos valores se leen al abrir (el diálogo solo se monta mientras está abierto): hoja inferior en móvil y ?segmento= de la URL.
  const [sheet] = useState(() => !window.matchMedia("(min-width: 640px)").matches);
  const [segmento] = useState<SegmentoId | "">(() => { const s = new URLSearchParams(window.location.search).get("segmento"); return isSegmentoId(s) ? s : ""; });

  const [step, setStep] = useState<Step>(1);
  const [sector, setSector] = useState<SectorValue | null>(() => (segmento ? sectorFromSegmento[segmento] : null));
  const [sectorOtro, setSectorOtro] = useState("");
  const [f, setF] = useState<Fields>({ nombre: "", empresa: "", email: "", telefono: "" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [netError, setNetError] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const refocus = useRef(false); // el foco solo salta al título cuando cambia el paso, no al abrir

  const sectorLabel = copy.step1.options.find((o) => o.value === sector)?.label ?? "";

  // Al abrir: bloquea el scroll de fondo, deja el resto de la página inerte y guarda dónde estaba el foco. Al cerrar, lo devuelve.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const oldOverflow = html.style.overflow;
    const oldPad = document.body.style.paddingRight;
    html.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    background.forEach((el) => el.setAttribute("inert", ""));
    const first = panelRef.current?.querySelector<HTMLElement>('input[type="radio"]:checked, input[type="radio"]');
    (first ?? headingRef.current)?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = oldOverflow;
      document.body.style.paddingRight = oldPad;
      background.forEach((el) => el.removeAttribute("inert"));
      if (prev && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, []);

  // Esc cierra; Tab y Mays+Tab dan la vuelta dentro del modal (foco atrapado).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { e.preventDefault(); closeDemo(); return; }
      if (e.key !== "Tab") return;
      const nodes = Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter((n) => n.offsetParent !== null || n === document.activeElement);
      if (!nodes.length) return;
      const firstEl = nodes[0], lastEl = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (!panelRef.current?.contains(active)) { e.preventDefault(); firstEl.focus(); }
      else if (e.shiftKey && active === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && active === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeDemo]);

  // El alto del modal se anima al cambiar de paso (o al aparecer el campo «Otro»).
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Tras cambiar de paso, el foco va al título del paso nuevo cuando termina su animación de entrada.
  function goTo(next: Step) { refocus.current = true; setStep(next); }
  function onEntered(def: unknown) { if ((def as { opacity?: number })?.opacity === 1) focusHeading(); }
  function focusHeading() { if (refocus.current) { refocus.current = false; headingRef.current?.focus({ preventScroll: true }); } }

  function goStep2() {
    if (!sector) return;
    if (sector === "otro" && !sectorOtro.trim()) { setErrors({ sectorOtro: copy.errors.otherSector }); document.getElementById(`${uid}-otro`)?.focus(); return; }
    setErrors({});
    goTo(2);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending || !sector) return;
    const nombre = f.nombre.trim(), empresa = f.empresa.trim(), email = f.email.trim().toLowerCase(), telefono = f.telefono.trim();
    const err: Errors = {};
    if (nombre.length < 2) err.nombre = copy.errors.name;
    if (empresa.length < 2) err.empresa = copy.errors.company;
    if (!EMAIL_RE.test(email)) err.email = copy.errors.email;
    if (telefono && !PHONE_RE.test(telefono)) err.telefono = copy.errors.phone;
    if (!consent) err.consent = copy.errors.consent;
    setErrors(err);
    setNetError(false);
    const firstBad = (["nombre", "empresa", "email", "telefono", "consent"] as const).find((k) => err[k]);
    if (firstBad) { document.getElementById(`${uid}-${firstBad}`)?.focus(); return; }

    setSending(true);
    try {
      const res = await fetch("/api/empresas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sector, sectorOtro: sector === "otro" ? sectorOtro : "", nombre, empresa, email, telefono, origen: origin ?? "", segmento, privacidad: true, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: string };
      if (data.status === "ok") { track("demo_submitted", { origin: origin ?? "", sector }); goTo("sent"); }
      else setNetError(true);
    } catch {
      setNetError(true);
    }
    setSending(false);
  }

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => { setF((p) => ({ ...p, [k]: e.target.value })); if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined })); };
  const dur = reduce ? 0 : 0.25;
  const [pre, post] = copy.step2.consent.split(copy.step2.consentLink);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      {/* Velo: ink al 35 %, fundido de 200 ms; al pulsarlo se cierra */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-ink/35"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.2 }}
        onClick={closeDemo}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92svh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] bg-white shadow-[0_24px_64px_rgba(20,20,18,0.18)] sm:max-h-[calc(100svh-48px)] sm:max-w-[520px] sm:rounded-[28px]"
        initial={reduce ? { opacity: 0 } : sheet ? { y: "100%" } : { opacity: 0, y: 24 }}
        animate={reduce ? { opacity: 1 } : sheet ? { y: 0 } : { opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : sheet ? { y: "100%" } : { opacity: 0, y: 24 }}
        transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
      >
        <div style={{ height }} className={`overflow-hidden ${reduce ? "" : "transition-[height] duration-[250ms] ease-out"}`}>
          <div ref={contentRef} className="px-5 pt-7 pb-[calc(32px+env(safe-area-inset-bottom))] sm:px-9 sm:pb-8">
            <AnimatePresence mode="wait" initial={false}>
              {step === "sent" ? (
                <motion.div key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: dur }} onAnimationComplete={onEntered} className="flex flex-col items-center gap-5 pt-5 sm:pt-5">
                  <Image src={copy.sent.illustration} width={120} height={120} alt="" unoptimized className="h-[120px] w-[120px]" />
                  <h2 id={titleId} ref={headingRef} tabIndex={-1} className="text-center text-[28px] leading-9 font-semibold text-ink outline-none">{copy.sent.title}</h2>
                  <p role="status" className="text-center text-[16px] leading-6 text-ink-muted">{copy.sent.text}</p>
                  <button type="button" onClick={closeDemo} className="inline-flex h-14 w-full cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-white px-6 text-[17px] leading-[22px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep">{copy.close}</button>
                </motion.div>
              ) : (
                <motion.div key="steps" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: dur }}>
                  {/* Barra superior: progreso y cerrar */}
                  <div className="flex items-center gap-4">
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <p className="text-[12px] leading-4 font-semibold tracking-[0.2em] text-ink-muted uppercase">{step === 1 ? copy.step1.progress : copy.step2.progress}</p>
                      <div className="flex gap-[6px]" aria-hidden>
                        <span className="h-1 flex-1 rounded-sm bg-ink" />
                        <span className={`h-1 flex-1 rounded-sm transition-colors duration-[250ms] ${step === 2 ? "bg-ink" : "bg-paper-deep"}`} />
                      </div>
                    </div>
                    <button type="button" onClick={closeDemo} aria-label={copy.close} className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-paper transition-colors duration-200 hover:bg-paper-deep">
                      <Image src="/empresas/iconos/cerrar.svg" width={20} height={20} alt="" unoptimized />
                    </button>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {step === 1 ? (
                      <motion.div key="s1" onAnimationComplete={onEntered} initial={{ opacity: 0, x: reduce ? 0 : -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -16 }} transition={{ duration: dur, ease: EASE }} className="mt-6 flex flex-col gap-6">
                        <div className="flex flex-col gap-[6px]">
                          <h2 id={titleId} ref={headingRef} tabIndex={-1} className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-ink outline-none">{copy.title}</h2>
                          <p className="text-[16px] leading-6 text-ink-muted">{copy.step1.subtitle}</p>
                        </div>
                        <fieldset className="m-0 flex min-w-0 flex-col gap-[10px] border-0 p-0">
                          <legend className="sr-only">{copy.step1.subtitle}</legend>
                          {copy.step1.options.map((o) => {
                            const on = sector === o.value;
                            return (
                              <label key={o.value} className={`flex min-h-20 cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus ${on ? "border-ink" : "border-line hover:border-line-strong"}`}>
                                <input type="radio" name={`${uid}-sector`} value={o.value} checked={on} onChange={() => { setSector(o.value); setErrors({}); }} className="sr-only" />
                                <span className="flex min-w-0 flex-1 flex-col gap-1">
                                  <span className="text-[16px] leading-[22px] font-medium text-ink">{o.label}</span>
                                  <span className="text-[13px] leading-[18px] text-ink-muted">{o.hint}</span>
                                </span>
                                <Radio on={on} />
                              </label>
                            );
                          })}
                          <AnimatePresence initial={false}>
                            {sector === "otro" && (
                              <motion.div key="otro" initial={{ height: reduce ? "auto" : 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: reduce ? "auto" : 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="-mx-1 overflow-hidden px-1">
                                <div className="pt-[2px] pb-1">
                                  <Field id={`${uid}-otro`} label={copy.step1.otherLabel} placeholder={copy.step1.otherPlaceholder} value={sectorOtro} maxLength={120} error={errors.sectorOtro} required onChange={(e) => { setSectorOtro(e.target.value); setErrors({}); }} />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </fieldset>
                        <PrimaryButton type="button" disabled={!sector} onClick={goStep2}>{copy.step1.next}<Arrow /></PrimaryButton>
                      </motion.div>
                    ) : (
                      <motion.form key="s2" noValidate onSubmit={submit} onAnimationComplete={onEntered} initial={{ opacity: 0, x: reduce ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : 16 }} transition={{ duration: dur, ease: EASE }} className="mt-6 flex flex-col gap-6">
                        <div className="flex flex-col gap-[6px]">
                          <h2 id={titleId} ref={headingRef} tabIndex={-1} className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-ink outline-none">{copy.step2.title}</h2>
                          <p className="text-[16px] leading-6 text-ink-muted">{copy.step2.subtitle}</p>
                        </div>
                        {/* Resumen del sector: «Cambiar» vuelve al paso 1 sin perder lo escrito */}
                        <div className="flex items-center justify-between gap-3 rounded-xl bg-paper px-4 py-3">
                          <div className="min-w-0">
                            <p className="text-[12px] leading-4 text-ink-muted">{copy.step2.sector}</p>
                            <p className="truncate text-[15px] leading-5 font-semibold text-ink">{sector === "otro" && sectorOtro.trim() ? `${sectorLabel}: ${sectorOtro.trim()}` : sectorLabel}</p>
                          </div>
                          <button type="button" onClick={() => goTo(1)} className="inline-flex min-h-11 shrink-0 cursor-pointer items-center px-1 text-[14px] leading-5 font-medium text-ink underline underline-offset-4 hover:decoration-2">{copy.step2.change}</button>
                        </div>
                        <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
                          <Field id={`${uid}-nombre`} label={copy.step2.fields.name.label} placeholder={copy.step2.fields.name.placeholder} autoComplete="name" value={f.nombre} onChange={set("nombre")} error={errors.nombre} required maxLength={100} />
                          <Field id={`${uid}-empresa`} label={copy.step2.fields.company.label} placeholder={copy.step2.fields.company.placeholder} autoComplete="organization" value={f.empresa} onChange={set("empresa")} error={errors.empresa} required maxLength={120} />
                          <Field id={`${uid}-email`} label={copy.step2.fields.email.label} placeholder={copy.step2.fields.email.placeholder} type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set("email")} error={errors.email} required maxLength={254} />
                          <Field id={`${uid}-telefono`} label={copy.step2.fields.phone.label} placeholder={copy.step2.fields.phone.placeholder} type="tel" inputMode="tel" autoComplete="tel" value={f.telefono} onChange={set("telefono")} error={errors.telefono} maxLength={24} />
                        </div>
                        {/* Honeypot: invisible para personas y para el teclado; los bots lo rellenan */}
                        <div className="sr-only-hp" aria-hidden="true">
                          <label>No rellenar<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
                        </div>
                        <div>
                          <label htmlFor={`${uid}-consent`} className="flex cursor-pointer items-start gap-3 py-1">
                            <input
                              id={`${uid}-consent`}
                              type="checkbox"
                              checked={consent}
                              aria-invalid={!!errors.consent}
                              aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
                              onChange={(e) => { setConsent(e.target.checked); if (errors.consent) setErrors((p) => ({ ...p, consent: undefined })); }}
                              className={`mt-px h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border-[1.5px] bg-white bg-center bg-no-repeat checked:border-ink checked:bg-ink ${errors.consent ? "border-danger" : "border-line-strong"}`}
                              style={consent ? { backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F3F1EA' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E\")", backgroundSize: "14px" } : undefined}
                            />
                            <span className="text-[14px] leading-5 text-ink-soft">
                              {pre}<Link href={copy.privacyHref} target="_blank" className="underline underline-offset-2 hover:text-ink">{copy.step2.consentLink}</Link>{post}
                            </span>
                          </label>
                          {errors.consent && <p id={`${uid}-consent-error`} className="mt-1 text-[13px] leading-[18px] text-danger">{errors.consent}</p>}
                        </div>
                        {netError && <p role="alert" className="text-[14px] leading-5 text-danger">{copy.networkError}</p>}
                        <div className="flex items-center gap-3">
                          <button type="button" onClick={() => goTo(1)} className="inline-flex h-14 w-[96px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-white px-4 text-[17px] leading-[22px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep sm:w-[132px] sm:px-6">{copy.step2.back}</button>
                          <PrimaryButton type="submit" disabled={sending} aria-busy={sending}>
                            {sending && <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-on-ink/30 border-t-on-ink" />}
                            {copy.step2.submit}
                            {!sending && <Arrow />}
                          </PrimaryButton>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** Modal «Reservar demo» (dos pasos + enviado). Lo abren todos los botones «Reservar demo» a través del proveedor. */
export function DemoModal() {
  const { open } = useDemoModal();
  return <AnimatePresence>{open && <Dialog />}</AnimatePresence>;
}
