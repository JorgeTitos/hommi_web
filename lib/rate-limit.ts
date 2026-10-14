// Límite sencillo de envíos por IP, en memoria.
// Aviso: en Vercel cada instancia serverless tiene su propia memoria, así que frena rachas de
// bots y errores, pero no es un límite global exacto. Para algo más estricto haría falta un almacén compartido.
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) { hits.set(key, recent); return false; }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) { // limpieza para que el mapa no crezca sin fin
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return true;
}
