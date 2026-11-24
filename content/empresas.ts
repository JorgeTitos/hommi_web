// Todo el copy de /empresas, en un solo sitio (igual que content/landing.ts).
// Los textos salen literales del Figma («Hommi», página «Website», sección «web empresas»).
// Para cambiar un texto, edita este archivo; no hace falta tocar los componentes.
//
// Marcas:
//   // TODO validar → lo que la página promete y la app aún no hace (se valida en las demos, según las notas del Figma).
//   // TODO legal   → revisar con alguien legal antes de publicar.
//   // TODO copy    → texto que no sale del Figma (por ejemplo, la metadata) y hay que revisar.

// ---------------------------------------------------------------- Metadata de la página
// TODO copy: el Figma no trae título ni descripción para buscadores; son un borrador sacado del titular y del subtítulo del hero.
export const metadata = {
  title: "Hommi para empresas · Entrega la casa con todo en orden",
  description:
    "Hommi pone en el móvil de tus compradores e inquilinos los documentos, garantías y equipos de su vivienda. Menos carga de postventa y una relación directa con tu cliente después de la entrega.",
  path: "/empresas",
  imageAlt: "Hommi: tu casa en el móvil", // TODO copy: alt de la imagen para compartir
};

// ---------------------------------------------------------------- Selector de web (fijo, abajo)
export const webSelector = {
  label: "Tipo de web", // aria-label del <nav>
  options: [
    { id: "particulares", label: "Particulares", href: "/" },
    { id: "empresas", label: "Empresas", href: "/empresas" },
  ],
} as const;

// ---------------------------------------------------------------- Segmentos (?segmento=…)
export type BadgeTone = "ok" | "warn" | "neutral";
export type SegmentoId = "promotoras" | "alquiler" | "servicios";
export const segmentoIds: SegmentoId[] = ["promotoras", "alquiler", "servicios"];
export const isSegmentoId = (v: string | null | undefined): v is SegmentoId => !!v && (segmentoIds as string[]).includes(v);

// ---------------------------------------------------------------- Navegación (dentro del hero)
export const nav = {
  chip: "Empresas",
  links: [
    { label: "Qué es", href: "#que-es" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  cta: "Reservar demo",
};

// ---------------------------------------------------------------- 01 · Hero
export const hero = {
  alt: "Pantalla de inicio de Hommi con los próximos pagos de la vivienda", // TODO copy: texto alternativo
  mockup: "/empresas/capturas/hero-inicio.webp",
  handAlt: "Una mano sujetando unas llaves", // TODO copy: texto alternativo
  eyebrow: "Hommi para empresas",
  title: "Entrega la casa con todo en orden.",
  // TODO validar: «con tu marca» (marca de la empresa dentro de la app).
  subtitle:
    "Hommi pone en el móvil de tus compradores e inquilinos los documentos, garantías y equipos de su vivienda, con tu marca. Menos carga de postventa y una relación directa con tu cliente después de la entrega.",
  cta: "Reservar demo",
  link: { label: "Ver cómo funciona", href: "#como-funciona" },
  note: "Demo de 20 minutos · Sin compromiso",
  card: {
    from: "Entregada por",
    company: "Tu promotora",
    rows: [
      { label: "Libro del edificio", badge: "Al día" },
      { label: "Garantía de acabados", value: "Hasta 12/03/2028" },
      { label: "Garantía estructural", value: "Hasta 12/03/2037" },
    ],
  },
};

// ---------------------------------------------------------------- 02 · Qué es Hommi (bento)
export const queEs = {
  id: "que-es",
  eyebrow: "Qué es Hommi",
  title: "Tu casa en el móvil.",
  text: "Hommi es la app donde cada hogar tiene todo lo de su vivienda: papeles, equipos, gastos y lo que vale. Con Hommi para empresas, tus clientes la reciben ya cargada.",
  beta: "En beta en iPhone",
  tile: {
    alt: "Pantalla de Hommi con las carpetas de documentos de la vivienda", // TODO copy: texto alternativo
    mockup: "/empresas/capturas/bento-documentos.webp",
    eyebrow: "Una sola app",
    title: "Cada vivienda, con su ficha completa desde el día de la entrega.",
    card: { title: "Libro del edificio", text: "Añadido por tu promotora", badge: "Al día" },
  },
  grid: [
    { icon: "documento", title: "Documentos", text: "Escrituras, contrato, certificado energético, seguro e hipoteca, en carpetas." },
    { icon: "equipo", title: "Equipos y garantías", text: "Caldera, aerotermia o electrodomésticos, con su manual, factura y garantía." },
    { icon: "euro", title: "Gastos", text: "IBI, comunidad, seguro y suministros, con sus fechas." },
    { icon: "valor", title: "Valor", text: "Lo invertido en la casa y lo que ya es suyo." },
  ],
} as const;

// ---------------------------------------------------------------- 03 · Problema
export const problema = {
  eyebrow: "El problema",
  title: "Al entregar la llave, los papeles se pierden. Y las llamadas empiezan.",
  text: "La documentación de una vivienda acaba repartida entre papeles, emails y carpetas. Cuando hace falta, nadie la encuentra. Y la pregunta llega a ti.",
  cards: [
    {
      segment: "Promotoras",
      title: "La postventa se atasca",
      text: "Incidencias por email, manuales en papel y garantías que nadie controla. El comprador te pide otra vez lo que ya le entregaste.",
      illustration: "/empresas/ilustraciones/problema-promotoras.svg",
    },
    {
      segment: "Gestoras de alquiler",
      title: "El inquilino te llama para todo",
      text: "¿Dónde está la llave de paso? ¿Cuándo se renueva el contrato? ¿Qué entraba en el inventario? Cada duda es una llamada.",
      illustration: "/empresas/ilustraciones/problema-alquiler.svg",
    },
    {
      segment: "Servicios del hogar",
      title: "Llegas tarde o a puerta fría",
      text: "Captar un cliente cuesta mucho, y casi siempre llegas cuando ya ha renovado o ya ha contratado con otro.",
      illustration: "/empresas/ilustraciones/problema-servicios.svg",
    },
  ],
  figures: [
    { value: 80, suffix: " %", text: "guarda los papeles de casa en una carpeta física" },
    { value: 66, suffix: " %", text: "los necesita cuando hay una avería" },
    { value: 54, suffix: " %", text: "los necesita al alquilar la vivienda" },
  ],
  source: "Encuesta de Hommi a 50 propietarios en España, septiembre de 2026.",
};

// ---------------------------------------------------------------- 04 · Solución (pestañas)
export const solucion = {
  id: "solucion",
  eyebrow: "La solución",
  title: "Una casa en el móvil por cada vivienda que entregas.",
  text: "Tú nos das la documentación. Nosotros la ordenamos vivienda a vivienda. Tu cliente la recibe lista para usar.",
  tabsLabel: "Segmento", // aria-label del tablist
  mockupAlt: "Pantalla de Hommi con la información de la vivienda", // TODO copy: texto alternativo
  gainLabel: "Lo que ganas",
  tabs: [
    {
      id: "promotoras" as SegmentoId,
      label: "Promotoras",
      title: "La vivienda se entrega en digital y con tu marca.", // TODO validar: marca
      // TODO validar: libro del edificio, planos y manuales cargados; incidencias de postventa con foto.
      // TODO legal: garantías de la LOE a 1, 3 y 10 años y libro del edificio.
      benefits: [
        "Libro del edificio, planos, manuales y certificados, cargados desde el primer día.",
        "Garantías de la LOE a 1, 3 y 10 años, con su fecha y lo que cubre cada una.",
        "Incidencias de postventa con foto, en la app y no por email.",
        "Una experiencia de entrega que ya puedes enseñar en la venta.",
      ],
      gain: "Menos carga de postventa y tu marca en el día a día del comprador.",
      mockup: "/empresas/capturas/solucion-promotoras.webp",
      card: { title: "Incidencia · Persiana del salón", text: "Enviada con 2 fotos", badge: { text: "En revisión", tone: "warn" as BadgeTone } },
    },
    {
      id: "alquiler" as SegmentoId,
      label: "Gestoras de alquiler",
      title: "El piso alquilado, explicado en el móvil del inquilino.",
      // TODO validar: dudas e incidencias por un solo canal.
      benefits: [
        "Contrato, inventario con fotos, fianza y certificado energético.",
        "Cómo funciona la casa: caldera, termo, llave de paso y electrodomésticos.",
        "Fechas clave: renovación, actualización de la renta y fin de contrato.",
        "Dudas e incidencias por un solo canal.",
      ],
      gain: "Menos llamadas, y entradas y salidas más limpias.",
      mockup: "/empresas/capturas/solucion-alquiler.webp",
      card: { title: "Tu contrato de alquiler", text: "Se renueva el 01/09/2027", badge: { text: "En vigor", tone: "ok" as BadgeTone } },
    },
    {
      id: "servicios" as SegmentoId,
      label: "Servicios del hogar",
      title: "Llega al hogar adecuado, en el momento justo.",
      // TODO validar: ofertas dentro de Hommi, datos de cada casa, contratación en un clic e inteligencia de mercado agregada.
      benefits: [
        "Ofertas dentro de Hommi para quien ha dado su permiso, cuando le sirven: por ejemplo, 30 días antes de renovar su seguro.",
        "Datos reales de cada casa: lo que paga de luz, cuándo vence su póliza o cuántos años tiene su caldera.",
        "Contratar es casi un clic: el usuario ya tiene sus datos en la app.",
        "Inteligencia de mercado agregada por código postal, sin identificar a nadie.",
      ],
      gain: "Una oferta que el usuario ha aceptado recibir convierte mejor que una llamada en frío.",
      mockup: "/empresas/capturas/solucion-servicios.webp",
      card: { title: "Tu seguro vence el 12/03/2027", text: "Tu aseguradora · ahorra ≈ 84 € al año", badge: { text: "Patrocinado", tone: "neutral" as BadgeTone } },
    },
  ],
};

// ---------------------------------------------------------------- 05 · Cómo funciona
export const comoFunciona = {
  id: "como-funciona",
  eyebrow: "Cómo funciona",
  title: "Tú no tienes que hacer casi nada.",
  // TODO validar: carga de la documentación por nuestra parte y «Medimos juntos» (uso e informe).
  steps: [
    { n: "01", title: "Nos cuentas tu cartera", text: "Qué promoción o qué pisos, cuántas viviendas y qué documentación entregas hoy." },
    { n: "02", title: "Lo cargamos por ti", text: "Ordenamos la documentación vivienda a vivienda. Sin trabajo extra para tu equipo." },
    { n: "03", title: "Invitas a tus clientes", text: "Reciben un enlace y entran con su casa ya preparada. Sin rellenar nada." },
    { n: "04", title: "Medimos juntos", text: "Cuántos entran, qué consultan y cuántas llamadas te ahorras." },
  ],
};

// ---------------------------------------------------------------- 06 · Preguntas frecuentes
export const faq = {
  id: "preguntas",
  eyebrow: "Antes de la demo",
  title: "Preguntas frecuentes",
  // TODO validar: marca (logo y promoción dentro de la casa de cada cliente), integraciones y Android.
  // TODO legal: RGPD y datos en la UE.
  items: [
    { q: "¿Cuánto cuesta?", a: "Depende del número de viviendas y de cómo quieras usar Hommi. El piloto tiene condiciones especiales. Te lo contamos en la demo." },
    { q: "¿Quién sube la documentación?", a: "Nosotros. Nos la pasas como la tengas (PDF, carpetas o enlaces) y la ordenamos vivienda a vivienda." },
    { q: "¿Tengo que cambiar mis sistemas?", a: "No. Para empezar no hace falta integrar nada. Si más adelante tiene sentido, lo conectamos con tus herramientas." },
    { q: "¿Qué pasa con los datos de mis clientes?", a: "Cumplimos el RGPD desde el diseño y los datos se guardan en la UE. Cada usuario decide qué comparte, con quién y para qué. Hommi no vende datos personales." },
    { q: "¿Puede ir con mi marca?", a: "Sí. Tu logo y tu promoción aparecen dentro de la casa de cada cliente, desde el primer día." },
    { q: "¿Y si el comprador vende o el inquilino se va?", a: "La documentación es de la vivienda, así que se puede pasar al siguiente propietario o inquilino." },
    { q: "¿En qué móviles funciona?", a: "Hoy en iPhone. Si tu cartera necesita Android, lo hablamos en la demo." },
  ],
  card: {
    title: "¿Tienes otra pregunta?",
    text: "Te la respondemos en la demo o por email, en hola@hommi.es.",
    illustration: "/empresas/ilustraciones/pregunta-otra.svg",
    cta: "Reservar demo",
  },
};

// ---------------------------------------------------------------- 07 · Piloto
export const piloto = {
  title: "Hagamos un piloto.",
  text: "Una promoción o un grupo de viviendas durante 3 meses. Cargamos la documentación, invitamos a tus clientes y te enseñamos qué ha pasado.",
  illustration: "/empresas/ilustraciones/piloto.svg",
  cta: "Reservar demo",
  facts: [
    { label: "Duración", value: "3 meses" },
    { label: "Tamaño", value: "De 20 a 50 viviendas" },
    { label: "Condiciones", value: "Especiales para el piloto" },
    { label: "Al terminar", value: "Informe de uso y resultados" },
  ],
};

// ---------------------------------------------------------------- Modal «Reservar demo»
export type SectorValue = "promotora" | "inmobiliaria" | "servicios" | "otro";
/** ?segmento= → sector preseleccionado en el modal. */
export const sectorFromSegmento: Record<SegmentoId, SectorValue> = {
  promotoras: "promotora",
  alquiler: "inmobiliaria",
  servicios: "servicios",
};
export const demoModal = {
  title: "Reserva una demo",
  step1: {
    progress: "Paso 1 de 2",
    subtitle: "Primero, ¿a qué se dedica tu empresa?",
    options: [
      { value: "promotora" as SectorValue, label: "Promotora o constructora", hint: "Obra nueva y entrega de viviendas" },
      { value: "inmobiliaria" as SectorValue, label: "Inmobiliaria o gestora", hint: "Alquiler y gestión de viviendas" },
      { value: "servicios" as SectorValue, label: "Servicios del hogar", hint: "Energía, seguros o mantenimiento" },
      { value: "otro" as SectorValue, label: "Otro", hint: "Cuéntanos a qué os dedicáis" },
    ],
    otherLabel: "¿Cuál es tu sector?",
    otherPlaceholder: "Escribe tu sector", // TODO copy: el Figma solo trae un ejemplo («Administración de fincas»)
    next: "Continuar",
  },
  step2: {
    progress: "Paso 2 de 2",
    title: "¿Cómo te contactamos?",
    subtitle: "Te escribimos en menos de 24 h para cerrar el día de la demo.",
    sector: "Sector",
    change: "Cambiar",
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre" },
      company: { label: "Empresa", placeholder: "Nombre de la empresa" },
      email: { label: "Email de trabajo", placeholder: "nombre@empresa.es" },
      phone: { label: "Teléfono (opcional)", placeholder: "600 000 000" },
    },
    consent: "He leído y acepto la política de privacidad.",
    consentLink: "política de privacidad", // parte del texto anterior que lleva el enlace a /privacidad
    back: "Atrás",
    submit: "Reservar demo",
  },
  sent: {
    title: "Listo. Ya tenemos tu solicitud.",
    text: "Te escribimos en menos de 24 h para cerrar el día y la hora de la demo.",
    illustration: "/empresas/ilustraciones/enviado.svg",
  },
  // TODO copy: el Figma solo da el error de red; estos mensajes de validación son un borrador (el del email es el de la lista de espera).
  errors: {
    otherSector: "Cuéntanos a qué se dedica tu empresa.",
    name: "Escribe tu nombre.",
    company: "Escribe el nombre de tu empresa.",
    email: "Revisa el email, parece que falta algo.",
    phone: "Revisa el teléfono, parece que falta algo.",
    consent: "Acepta la política de privacidad para continuar.",
  },
  privacyHref: "/privacidad",
  networkError: "No hemos podido enviarlo. Prueba otra vez o escríbenos a hola@hommi.es.",
  close: "Cerrar",
};
