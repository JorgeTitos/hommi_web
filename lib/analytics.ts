// Medición desactivada: de momento no se carga ninguna herramienta de analítica ni se usan cookies de medición.
// Las llamadas a track() se dejan en los componentes por si se vuelve a activar (haría falta consentimiento de cookies).
type Props = Record<string, string | number | boolean | undefined>;

export function track(event: string, props?: Props) {
  void event;
  void props;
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
