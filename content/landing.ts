// Todo el copy y las rutas de imágenes de la landing, en un solo sitio.
// Para cambiar un texto o una imagen, edita este archivo; no hace falta tocar los componentes.
// Las pantallas del iPhone se cambian sustituyendo el archivo de /public/mockups/ (mismo nombre).

import type { HeadlinePart } from "@/components/HeadlineIllustrated";

export type Illustration = { src: string; width: number; height: number; alt: string };
export type PastelColor = "cielo" | "mantequilla" | "rosa" | "melocoton";

// ---------------------------------------------------------------- Ilustraciones
export const illustrations = {
  perroAgobiado: { src: "/illustrations/perro-agobiado.png", width: 439, height: 421, alt: "Un perro agobiado entre facturas y una calculadora" },
  perroAlquilando: { src: "/illustrations/perro-alquilando.png", width: 486, height: 375, alt: "Un perro con las llaves junto a una casa" },
  perroMovil: { src: "/illustrations/perro-movil.png", width: 453, height: 348, alt: "Un perro señalando una casa en la pantalla del móvil" },
  perroVenta: { src: "/illustrations/perro-venta.png", width: 540, height: 360, alt: "Un perro feliz saludando junto a su casa" },
  perroPareja: { src: "/illustrations/perro-pareja.png", width: 524, height: 345, alt: "Una pareja de perros contentos" },
  perroTranquilo: { src: "/illustrations/perro-tranquilo.png", width: 479, height: 422, alt: "Un perro tranquilo sentado" },
  perroPortatil: { src: "/illustrations/perro-portatil.png", width: 638, height: 379, alt: "Un perro buscando algo en su portátil" },
  perroLlaves: { src: "/illustrations/perro-llaves.png", width: 545, height: 410, alt: "Un perro feliz con un llavero en forma de casa" },
  perroDescansando: { src: "/illustrations/perro-descansando.png", width: 581, height: 399, alt: "Un perro durmiendo en su cama" },
} satisfies Record<string, Illustration>;

export const logo = { src: "/brand/hommi-logo.png", width: 763, height: 763 };

// ---------------------------------------------------------------- Mockups del hero
// Imágenes de iPhone con marco incluido, en /public/mockups/. Para cambiarlas, sustituye el archivo (misma proporción).
// Se sirven tal cual (sin recomprimir) para conservar la nitidez: ver components/Hero.tsx.
export const mockups = {
  front: { src: "/mockups/mockuphommi1.png", width: 659, height: 1271, alt: "Pantalla de inicio de Hommi: «Todo en orden», con accesos rápidos y próximos vencimientos" },
  back: { src: "/mockups/mockuphommi2.png", width: 653, height: 1259, alt: "Pantalla de documentos de Hommi: «24 documentos», con los más recientes" },
};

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
  // Titular: la segunda línea va en ink-soft y lleva la ilustración al final.
  headline: [
    "Tu casa cabe",
    { brMobile: true },
    "en el móvil.",
    { br: true },
    { soft: "Y se ordena sola." },
    { illustration: "perroMovil", height: "1.48em" },
  ] as HeadlinePart[],
  subtitle:
    "Escrituras, facturas, garantías, gastos y mucho más en un solo sitio. Le haces una foto a un papel y Hommi lo ordena solo.",
  // Prueba social bajo el formulario: avatares (perros de la marca), 5 estrellas y un texto.
  // TODO: confirmar que la cifra es cierta antes de publicar (no es una estimación ni la de la encuesta).
  proof: {
    count: "+50",
    text: "usuarios ya tienen su casa en el móvil",
    stars: 5,
    avatars: ["/avatars/avatar-1.png", "/avatars/avatar-2.png", "/avatars/avatar-3.png", "/avatars/avatar-4.png", "/avatars/avatar-5.png"],
  },
};

// ---------------------------------------------------------------- Momentos
export const moments = {
  eyebrow: "cuándo lo vas a agradecer",
  title: "Los papeles de tu casa siempre hacen falta en el peor momento.",
  cards: [
    { color: "cielo", title: "Cuando vendes.", text: "El comprador, el notario y el banco te piden lo mismo. Lo tienes todo en un enlace.", illustration: "perroAlquilando", size: [151, 129] },
    { color: "mantequilla", title: "Cuando algo se rompe.", text: "La factura de la caldera y su garantía, en el móvil, así el técnico no espera.", illustration: "perroAgobiado", size: [135, 135] },
    { color: "rosa", title: "Cuando alquilas.", text: "Certificado energético, inventario y recibos, listos para compartir.", illustration: "perroVenta", size: [168, 122] },
  ] as Array<{ color: PastelColor; title: string; text: string; illustration: keyof typeof illustrations; size: [number, number] }>,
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
    { title: "Se ordena solo", text: "Nada de carpetas que mantener.", color: "cielo", illustration: "perroDescansando" },
    { title: "Desde el móvil", text: "Hommi va contigo, no en un cajón.", color: "mantequilla", illustration: "perroMovil" },
    { title: "Historial de reformas", text: "Qué se hizo, cuándo y cuánto costó.", color: "mantequilla", illustration: "perroAgobiado" },
    { title: "Búsqueda rápida", text: "Escribe lo que necesites y aparece.", color: "rosa", illustration: "perroPortatil" },
    // TODO: confirmar que entra en el MVP
    { title: "Tu hogar compartido", text: "Con tu pareja o inquilino.", color: "melocoton", illustration: "perroPareja" },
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
