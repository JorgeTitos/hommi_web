"use client";
import { useEffect } from "react";
import { CONSENT_EVENT, getConsent } from "@/lib/consent";

type PostHog = typeof import("posthog-js").default;

/** Carga PostHog solo tras aceptar cookies. Si se rechazan (o se cambia de opinión), se detiene. */
export function Analytics() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";
    let ph: PostHog | null = null;

    async function apply() {
      const consent = getConsent();
      if (consent === "accepted" && key) {
        if (!ph) {
          ph = (await import("posthog-js")).default;
          ph.init(key, { api_host: host, person_profiles: "identified_only", capture_pageview: true });
        } else {
          ph.opt_in_capturing();
        }
        (window as unknown as { posthog?: PostHog }).posthog = ph;
      } else if (ph) {
        ph.opt_out_capturing();
        ph.reset();
        delete (window as unknown as { posthog?: PostHog }).posthog;
      }
    }

    apply();
    window.addEventListener(CONSENT_EVENT, apply);
    return () => window.removeEventListener(CONSENT_EVENT, apply);
  }, []);
  return null;
}
