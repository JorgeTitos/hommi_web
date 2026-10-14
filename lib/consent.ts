export const CONSENT_KEY = "hommi_cookie_consent";
export const CONSENT_EVENT = "hommi:consent";
export type Consent = "accepted" | "rejected" | null;

export function getConsent(): Consent {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "rejected" ? v : null;
  } catch { return null; }
}

export function setConsent(value: "accepted" | "rejected") {
  try { window.localStorage.setItem(CONSENT_KEY, value); } catch { /* sin almacenamiento: se pregunta de nuevo */ }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}
