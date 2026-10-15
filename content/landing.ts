// Todo el copy y las rutas de imágenes de la landing, en un solo sitio.
// Para cambiar un texto o una imagen, edita este archivo; no hace falta tocar los componentes.
// Las pantallas del iPhone se cambian sustituyendo el archivo de /public/mockups/ (mismo nombre).

import type { HeadlinePart } from "@/components/HeadlineIllustrated";

export type Illustration = { src: string; width: number; height: number; alt: string };
export type PastelColor = "cielo" | "mantequilla" | "rosa" | "melocoton";

// ---------------------------------------------------------------- Ilustraciones
export const illustrations = {
  caracol: { src: "/illustrations/caracol-casa.png", width: 768, height: 527, alt: "Un caracol que lleva su casa a cuestas" },
  llave: { src: "/illustrations/llave-casa.png", width: 731, height: 454, alt: "Una casa sonriente con su llave" },
  casa: { src: "/illustrations/casa-sonriente.png", width: 638, height: 662, alt: "Una casa que sonríe con tres destellos" },
  gato: { src: "/illustrations/gato-documentos.png", width: 346, height: 272, alt: "Un gato dormido sobre una pila de papeles" },
  cocodrilo: { src: "/illustrations/cocodrilo-gastos.png", width: 440, height: 270, alt: "Un cocodrilo con calculadora y facturas" },
  cocodriloCelebra: { src: "/illustrations/cocodrilo-celebra.png", width: 1128, height: 662, alt: "Un cocodrilo celebra su nueva casa con las llaves en la mano" },
  cocodriloLlaves: { src: "/illustrations/cocodrilo-llaves.png", width: 1158, height: 625, alt: "Un cocodrilo con las llaves de casa y los papeles" },
  casaMovil: { src: "/illustrations/casa-movil.png", width: 811, height: 631, alt: "Una casa sonriente mirando el móvil" },
  pareja: { src: "/illustrations/pareja.png", width: 929, height: 579, alt: "Una pareja mirando juntos" },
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
    { label: "Beneficios", href: "#beneficios" },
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
  heroNote: "Te avisaremos cuando abramos.",
  ctaNote: "Solo para avisarte cuando abramos.",
  success: "Estás dentro. Te escribimos cuando abramos.",
  duplicate: "Ya estabas en la lista. Te avisaremos igual.",
  invalid: "Revisa el email, parece que falta algo.",
  error: "No hemos podido apuntarte. Prueba otra vez en un momento.",
};

// ---------------------------------------------------------------- Hero
export const hero = {
  eyebrow: "lista de espera abierta",
  // Titular: la segunda línea va en ink-soft y lleva la ilustración al final (inclinada 5,4° en sentido antihorario).
  headline: [
    "Tu casa cabe en el móvil.",
    { br: true },
    { soft: "Y está en orden." },
    { illustration: "casaMovil", rotate: -5.4, height: "1.125em" },
  ] as HeadlinePart[],
  subtitle:
    "Escrituras, facturas, garantías, gastos y mucho más en un solo sitio. Le haces una foto a un papel y Hommi lo ordena solo.",
  screen: "ficha" as ScreenKey,
};

// ---------------------------------------------------------------- Momentos
export const moments = {
  eyebrow: "cuándo lo vas a agradecer",
  title: "Los papeles de tu casa siempre hacen falta en el peor momento.",
  cards: [
    { color: "cielo", title: "Cuando vendes.", text: "El comprador, el notario y el banco te piden lo mismo. Lo tienes todo en un enlace.", illustration: "cocodriloCelebra" },
    { color: "mantequilla", title: "Cuando algo se rompe.", text: "La factura de la caldera y su garantía, en el móvil, así el técnico no espera.", illustration: "cocodrilo" },
    { color: "rosa", title: "Cuando alquilas.", text: "Certificado energético, inventario y recibos, listos para compartir.", illustration: "cocodriloLlaves" },
  ] as Array<{ color: PastelColor; title: string; text: string; illustration: keyof typeof illustrations }>,
};

// ---------------------------------------------------------------- Cómo funciona
export const how = {
  id: "como-funciona",
  eyebrow: "así funciona",
  title: "Tres pasos.\nEl resto lo hace Hommi.",
  steps: [
    { n: "01", title: "Hazle una foto.", text: "O sube un PDF, o reenvía el email de la factura." },
    { n: "02", title: "Hommi lo ordena.", text: "Reconoce qué es, saca las fechas y los importes, y lo guarda donde toca." },
    { n: "03", title: "Lo encuentras en segundos.", text: "Busca «caldera» y ahí está: factura, garantía y manual." },
  ],
};

// ---------------------------------------------------------------- Y además
export const extras = {
  id: "beneficios",
  eyebrow: "además",
  title: "Pensado para que no tengas que preocuparte por ello.",
  // Orden de lectura = orden de las tarjetas en el mosaico (ver components/Extras.tsx). Nunca dos pasteles iguales juntos.
  items: [
    { title: "Se ordena solo", text: "Nada de carpetas que mantener.", color: "cielo", illustration: "gato" },
    { title: "Desde el móvil", text: "Hommi va contigo, no en un cajón.", color: "mantequilla", illustration: "movil" },
    { title: "Historial de reformas", text: "Qué se hizo, cuándo y cuánto costó.", color: "mantequilla", illustration: "cocodrilo" },
    { title: "Búsqueda rápida", text: "Escribe lo que necesites y aparece.", color: "rosa", illustration: "portatil" },
    // TODO: confirmar que entra en el MVP
    { title: "Tu hogar compartido", text: "Con tu pareja o inquilino.", color: "melocoton", illustration: "pareja" },
  ] as Array<{ title: string; text: string; color: PastelColor; illustration: keyof typeof illustrations }>,
};

// ---------------------------------------------------------------- Privacidad
export const privacy = {
  id: "privacidad",
  eyebrow: "tus datos",
  title: "Tu casa es tuya. Tus datos, también.",
  // TODO: confirmar con el equipo antes de publicar (no prometemos nada técnico sin confirmar)
  text: "Tú decides qué compartes y con quién.",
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
  title: "Preguntas frecuentes",
  // Todas se muestran abiertas.
  items: [
    { q: "¿Qué es Hommi?", a: "Es la APP para tener tu casa en el móvil: Documentos, equipos, garantías, gastos, valor y mucho más." },
    { q: "¿Cuándo sale?", a: "Estamos terminando la primera versión. Apúntate a la lista de espera para ser el primero en probarla." },
    { q: "¿Cuánto cuesta?", a: "Tener tu casa en Hommi no cuesta nada. Apúntate a la lista de espera para tener todos los detalles." },
    { q: "¿Qué hacéis con mi email?", a: "Solo lo usamos para avisarte del lanzamiento. No lo compartimos con nadie y puedes pedir que lo borremos cuando quieras." },
  ],
};

// ---------------------------------------------------------------- CTA final
export const finalCta = {
  headline: ["Pon tu casa", { br: true }, "en orden"] as HeadlinePart[],
  text: "Déjanos tu email y te avisamos cuando abramos.",
};

// ---------------------------------------------------------------- Footer
export const footer = {
  descriptor: "Hommi · Tu casa en el móvil",
  // Como en Figma: la columna Legal (Privacidad, Aviso legal, Cookies) está oculta en el diseño.
  // Las páginas /privacidad, /aviso-legal y /cookies siguen existiendo.
  columns: [
    {
      title: "Producto",
      links: [
        { label: "Cómo funciona", href: "#como-funciona" },
        { label: "Beneficios", href: "#beneficios" },
        { label: "Preguntas", href: "#preguntas" },
      ],
    },
    {
      title: "Contacto",
      links: [{ label: "hola@hommi.es", href: "mailto:hola@hommi.es" }],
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
