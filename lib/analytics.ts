// Envoltorio de PostHog. Mientras no haya consentimiento (o PostHog no esté cargado) no hace nada.
// La carga real de posthog-js llega en components/Analytics.tsx, solo tras aceptar cookies.
type Props = Record<string, string | number | boolean | undefined>;
type PostHogLike = { capture: (event: string, props?: Props) => void };

export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  const ph = (window as unknown as { posthog?: PostHogLike }).posthog;
  ph?.capture(event, props);
}

/** UTM de la URL actual (utm_source, utm_medium…). */
export function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((v, k) => {
    if (k.startsWith("utm_")) out[k] = v;
  });
  return out;
}
