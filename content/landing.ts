// Todo el copy y las rutas de imágenes de la landing, en un solo sitio.
// Para cambiar un texto o una imagen, edita este archivo; no hace falta tocar los componentes.
// Las pantallas del iPhone se cambian sustituyendo el archivo de /public/mockups/ (mismo nombre).

export type Illustration = { src: string; width: number; height: number; alt: string };
export type PastelColor = "cielo" | "mantequilla" | "rosa" | "melocoton";

// ---------------------------------------------------------------- Ilustraciones
export const illustrations = {
  caracol: { src: "/illustrations/caracol-casa.png", width: 768, height: 527, alt: "Un caracol que lleva su casa a cuestas" },
  llave: { src: "/illustrations/llave-casa.png", width: 731, height: 454, alt: "Una casa sonriente con su llave" },
  casa: { src: "/illustrations/casa-sonriente.png", width: 638, height: 662, alt: "Una casa que sonríe con tres destellos" },
  gato: { src: "/illustrations/gato-documentos.png", width: 346, height: 272, alt: "Un gato dormido sobre una pila de papeles" },
  cocodrilo: { src: "/illustrations/cocodrilo-gastos.png", width: 440, height: 270, alt: "Un cocodrilo con calculadora y facturas" },
  portatil: { src: "/illustrations/persona-portatil.png", width: 380, height: 240, alt: "Una persona buscando algo en su portátil" },
  movil: { src: "/illustrations/persona-movil.png", width: 360, height: 245, alt: "Una persona mirando su móvil" },
  cafe: { src: "/illustrations/persona-cafe.png", width: 331, height: 250, alt: "Una persona tomando un café con calma" },
} satisfies Record<string, Illustration>;

export const logo = { src: "/brand/hommi-logo.png", width: 763, height: 763 };

// ---------------------------------------------------------------- Pantallas del iPhone
// TODO: sustituir por mockup real (mismo nombre de archivo en /public/mockups/, proporción 390×844)
export const screens = {
  ficha: { src: "/mockups/ficha-casa.png", alt: "Pantalla Ficha de la casa" },
  documentos: { src: "/mockups/documentos.png", alt: "Pantalla Documentos" },
  avisos: { src: "/mockups/avisos.png", alt: "Pantalla Avisos" },
  gastos: { src: "/mockups/gastos.png", alt: "Pantalla Gastos" },
  valor: { src: "/mockups/valor.png", alt: "Pantalla Valor" },
  compartir: { src: "/mockups/compartir.png", alt: "Pantalla Compartir" },
} as const;
export type ScreenKey = keyof typeof screens;

// ---------------------------------------------------------------- Navegación
export const nav = {
  links: [
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Qué incluye", href: "#que-incluye" },
    { label: "Privacidad", href: "#privacidad" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  cta: "Unirme a la lista",
};

// ---------------------------------------------------------------- Lista de espera
export const waitlist = {
  label: "Tu email",
  placeholder: "tu@email.com",
  button: "Apuntarme",
  sending: "Apuntándote…",
  privacyNote: "Solo para avisarte cuando abramos. Al apuntarte aceptas la",
  privacyLink: { label: "política de privacidad", href: "/privacidad" },
  success: "Estás dentro. Te escribimos cuando abramos.",
  duplicate: "Ya estabas en la lista. Te avisaremos igual.",
  invalid: "Revisa el email, parece que falta algo.",
  error: "No hemos podido apuntarte. Prueba otra vez en un momento.",
};

// ---------------------------------------------------------------- Hero
export const hero = {
  eyebrow: "el pasaporte de tu casa",
  // Titular ilustrado: textos e ilustraciones intercalados.
  headline: [
    "Tu casa lo guarda todo.",
    { illustration: "caracol" },
    "Tú solo la abres.",
    { illustration: "llave" },
  ] as Array<string | { illustration: keyof typeof illustrations }>,
  // Alternativa por si no cupiera bien: "Tu casa, en orden."
  subtitle:
    "Escrituras, facturas, garantías, gastos y lo que vale tu casa, en un solo sitio. Le haces una foto a un papel y Hommi lo ordena solo.",
  screen: "ficha" as ScreenKey,
  screenBehind: "documentos" as ScreenKey,
};

// ---------------------------------------------------------------- Momentos
export const moments = {
  eyebrow: "cuándo lo vas a agradecer",
  title: "Los papeles de la casa siempre hacen falta en el peor momento.",
  cards: [
    { color: "cielo", title: "Cuando vendes.", text: "El comprador, el notario y el banco te piden lo mismo. Lo tienes todo en un enlace.", illustration: "casa" },
    { color: "mantequilla", title: "Cuando algo se rompe.", text: "La factura de la caldera y su garantía, en el móvil, mientras el técnico espera.", illustration: "cocodrilo" },
    { color: "rosa", title: "Cuando alquilas.", text: "Certificado energético, inventario y recibos, listos para compartir.", illustration: "llave" },
  ] as Array<{ color: PastelColor; title: string; text: string; illustration: keyof typeof illustrations }>,
};

// ---------------------------------------------------------------- Cómo funciona
export const how = {
  id: "como-funciona",
  eyebrow: "así funciona",
  title: "Tres pasos. El resto lo hace Hommi.",
  steps: [
    { n: "01", title: "Hazle una foto.", text: "O sube un PDF, o reenvía el email de la factura." },
    { n: "02", title: "Hommi lo ordena.", text: "Reconoce qué es, saca las fechas y los importes, y lo guarda donde toca." },
    { n: "03", title: "Lo encuentras en segundos.", text: "Busca «caldera» y ahí está: factura, garantía y manual." },
  ],
};

// ---------------------------------------------------------------- Qué incluye (features con iPhone)
export const features = {
  id: "que-incluye",
  eyebrow: "qué incluye",
  title: "Todo lo que es tu casa, en una sola app.",
  items: [
    { title: "Documentos y equipos.", text: "Escrituras, catastro, IBI, seguro, hipoteca. Y cada equipo de la casa con su factura, su garantía y su manual.", screen: "documentos" },
    { title: "Avisos con tiempo.", text: "Te recordamos cuándo vence una garantía, un pago o una revisión. Con calma y antes de que corra prisa.", screen: "avisos" },
    { title: "Lo que te cuesta tu casa.", text: "Los gastos salen solos de tus recibos y facturas. Sin hojas de cálculo.", screen: "gastos" },
    // Nunca la palabra «tasación».
    { title: "Lo que vale tu casa.", text: "Lo que has invertido, una estimación orientativa de su valor y lo que te queda por pagar de hipoteca.", screen: "valor" },
    { title: "Compártelo cuando lo necesites.", text: "Un enlace o un PDF para el comprador, el inquilino o el técnico. Tú eliges qué se ve.", screen: "compartir" },
  ] as Array<{ title: string; text: string; screen: ScreenKey }>,
};

// ---------------------------------------------------------------- Y además
export const extras = {
  eyebrow: "y además",
  title: "Pensado para que no tengas que pensar en ello.",
  // Orden = posición en el grid (ver components/Extras.tsx). Nunca dos pasteles iguales juntos.
  items: [
    { title: "Se ordena solo", text: "Nada de carpetas que mantener.", color: "cielo", illustration: "gato" },
    { title: "Desde el móvil", text: "Hommi va contigo, no en un cajón.", color: "mantequilla", illustration: "movil" },
    { title: "Búsqueda rápida", text: "Escribe lo que buscas y aparece.", color: "rosa", illustration: "portatil" },
    // TODO: confirmar que entra en el MVP
    { title: "Para tu pareja también", text: "Los dos con la misma información.", color: "melocoton", illustration: "casa" },
    { title: "Historial de reformas", text: "Qué se hizo, cuándo y cuánto costó.", color: "mantequilla", illustration: "cocodrilo" },
    { title: "Sin jerga", text: "Te lo contamos como lo contarías tú.", color: "cielo", illustration: "cafe" },
  ] as Array<{ title: string; text: string; color: PastelColor; illustration: keyof typeof illustrations }>,
};

// ---------------------------------------------------------------- Privacidad
export const privacy = {
  id: "privacidad",
  eyebrow: "tus datos",
  title: "Tu casa es tuya. Tus datos, también.",
  // TODO: confirmar con el equipo antes de publicar (no prometemos nada técnico sin confirmar)
  text: "Te pedimos datos delicados, así que te explicamos siempre para qué. No vendemos tu información ni la usamos para publicidad. Tú decides qué compartes y con quién.",
  points: [
    "Cada dato dice para qué lo usamos.",
    "Compartes solo lo que eliges.",
    // TODO: confirmar — ubicación de los servidores
    "Datos guardados en servidores de la Unión Europea.",
  ],
};

// ---------------------------------------------------------------- Preguntas
export const faq = {
  id: "preguntas",
  eyebrow: "preguntas",
  title: "Preguntas justas.",
  items: [
    { q: "¿Qué es Hommi?", a: "El pasaporte de tu casa: tus documentos, equipos, garantías, gastos y una estimación de lo que vale, en una app que se ordena sola." },
    { q: "¿Cuándo sale?", a: "Estamos terminando la primera versión. Quien esté en la lista de espera la prueba antes que nadie." },
    { q: "¿Cuánto cuesta?", a: "Todavía lo estamos decidiendo. Los de la lista de espera lo sabréis primero, y podréis probarla antes de pagar nada." },
    { q: "¿Hommi tasa mi casa?", a: "No. Te damos una estimación orientativa, en horquilla, a partir de los metros y los precios de tu zona. Para una tasación oficial necesitas un tasador." },
    { q: "¿Qué hacéis con mi email?", a: "Solo lo usamos para avisarte del lanzamiento. No lo compartimos con nadie y puedes pedir que lo borremos cuando quieras." },
    { q: "¿Qué pasa cuando me apunto?", a: "Nada más. Te escribimos cuando abramos para que seas de los primeros en probarla." },
  ],
};

// ---------------------------------------------------------------- CTA final
export const finalCta = {
  headline: ["Pon tu casa", { illustration: "caracol" }, "en orden."] as Array<string | { illustration: keyof typeof illustrations }>,
  text: "Déjanos tu email y te avisamos cuando abramos.",
};

// ---------------------------------------------------------------- Footer
export const footer = {
  descriptor: "Hommi · El pasaporte de tu casa",
  columns: [
    {
      title: "Producto",
      links: [
        { label: "Cómo funciona", href: "#como-funciona" },
        { label: "Qué incluye", href: "#que-incluye" },
        { label: "Privacidad", href: "#privacidad" },
        { label: "Preguntas", href: "#preguntas" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacidad", href: "/privacidad" },
        { label: "Aviso legal", href: "/aviso-legal" },
        { label: "Cookies", href: "/cookies" },
      ],
    },
    {
      title: "Contacto",
      // TODO: email de contacto
      links: [{ label: "Email de contacto (próximamente)", href: "" }],
    },
  ],
  copyright: "© 2026 Hommi",
  // TODO: redes sociales (de momento no hay)
};

// ---------------------------------------------------------------- Cookies
export const cookies = {
  text: "Usamos cookies de medición para saber cuánta gente se apunta y mejorar la página. Tú eliges.",
  accept: "Aceptar",
  reject: "Rechazar",
  moreLink: { label: "Política de cookies", href: "/cookies" },
};
