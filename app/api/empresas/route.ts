import { type NextRequest } from "next/server";
import { demoModal, isSegmentoId } from "@/content/empresas";
import { rateLimit } from "@/lib/rate-limit";

// Solicitudes de demo de /empresas. Misma ruta de datos que /api/waitlist: el mismo Apps Script y las mismas variables
// de entorno, pero con la acción «empresas», que escribe en la pestaña «Demos empresas» (la hoja de la lista de espera no se toca).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,24}$/;
const ORIGINS = ["nav", "hero", "preguntas", "piloto"];

type Status = "ok" | "invalid" | "error";
const json = (status: Status, http = 200) => Response.json({ status }, { status: http });

/** Texto limpio: sin caracteres de control, sin espacios de más y con un máximo de caracteres. */
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  const scriptUrl = process.env.WAITLIST_SCRIPT_URL;
  const secret = process.env.WAITLIST_SECRET;
  if (!scriptUrl || !secret) {
    console.error("[empresas] Faltan WAITLIST_SCRIPT_URL o WAITLIST_SECRET");
    return json("error", 500);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconocida";
  if (!rateLimit(`empresas:${ip}`)) return json("error", 429);

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json("invalid", 400); }
  if (!body || typeof body !== "object") return json("invalid", 400);

  // Honeypot: si llega relleno es un bot. Respondemos "ok" sin guardar nada para no darle pistas.
  if (typeof body.website === "string" && body.website.trim() !== "") return json("ok");

  const sectorOption = demoModal.step1.options.find((o) => o.value === body.sector);
  const sectorOtro = clean(body.sectorOtro, 120);
  const nombre = clean(body.nombre, 100);
  const empresa = clean(body.empresa, 120);
  const email = clean(body.email, 254).toLowerCase();
  const telefono = clean(body.telefono, 24);
  const origen = ORIGINS.includes(String(body.origen)) ? String(body.origen) : "";
  const segmento = isSegmentoId(typeof body.segmento === "string" ? body.segmento : null) ? String(body.segmento) : "";

  if (
    !sectorOption ||
    (sectorOption.value === "otro" && !sectorOtro) ||
    nombre.length < 2 ||
    empresa.length < 2 ||
    !EMAIL_RE.test(email) ||
    (telefono && !PHONE_RE.test(telefono)) ||
    body.privacidad !== true
  ) {
    return json("invalid", 400);
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      // text/plain evita problemas con Apps Script; el contenido sigue siendo JSON
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: secret,
        accion: "empresas",
        sector: sectorOption.label,
        sectorOtro: sectorOption.value === "otro" ? sectorOtro : "",
        nombre,
        empresa,
        // «correo» y no «email»: si el Apps Script aún es la versión vieja (solo lista de espera), no reconoce este campo y
        // responde error en vez de apuntar el email de la demo en la lista de espera.
        correo: email,
        telefono,
        origen,
        segmento,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const data = (await res.json()) as { status?: string };
    // El script nuevo contesta con «accion: empresas»; cualquier otra respuesta se trata como error.
    if (data.status === "ok" && (data as { accion?: string }).accion === "empresas") return json("ok");
    console.error("[empresas] Respuesta inesperada del script:", data);
    return json("error", 502);
  } catch (err) {
    console.error("[empresas] Error al llamar al script:", err);
    return json("error", 502);
  }
}
