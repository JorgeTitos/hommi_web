import { type NextRequest } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status: "ok" | "duplicate" | "invalid" | "error", http = 200) => Response.json({ status }, { status: http });

export async function POST(request: NextRequest) {
  const scriptUrl = process.env.WAITLIST_SCRIPT_URL;
  const secret = process.env.WAITLIST_SECRET;
  if (!scriptUrl || !secret) {
    console.error("[waitlist] Faltan WAITLIST_SCRIPT_URL o WAITLIST_SECRET");
    return json("error", 500);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconocida";
  if (!rateLimit(ip)) return json("error", 429);

  let body: { email?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return json("invalid", 400); }

  // Honeypot: si llega relleno es un bot. Respondemos "ok" sin guardar nada para no darle pistas.
  if (typeof body.website === "string" && body.website.trim() !== "") return json("ok");

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return json("invalid", 400);

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      // text/plain evita problemas con Apps Script; el contenido sigue siendo JSON
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: secret, email }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const data = (await res.json()) as { status?: string };
    if (data.status === "ok") return json("ok");
    if (data.status === "duplicate") return json("duplicate");
    console.error("[waitlist] Respuesta inesperada del script:", data);
    return json("error", 502);
  } catch (err) {
    console.error("[waitlist] Error al llamar al script:", err);
    return json("error", 502);
  }
}
