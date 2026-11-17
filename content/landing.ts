// Todo el copy y las rutas de imágenes de la landing, en un solo sitio.
// Para cambiar un texto o una imagen, edita este archivo; no hace falta tocar los componentes.
// Las capturas del móvil están en /public/mockups/v2/ (se cambian sustituyendo el archivo con el mismo nombre).

export const logo = { src: "/brand/hommi-logo.png", width: 512, height: 512 };

// ---------------------------------------------------------------- Ilustraciones (SVG exportados del Figma)
export type IllustrationKey =
  | "hamaca" | "documento" | "lavadora" | "calendario" | "casa"
  | "movil" | "calendarioGrande" | "factura"
  | "propiedad" | "hipoteca" | "seguros" | "equipos" | "gastos" | "vale";

// Tamaños en px a 1440 (los del Figma). El alto y el ancho se usan solo para reservar el espacio.
export const illustrations: Record<IllustrationKey, { src: string; width: number; height: number }> = {
  hamaca: { src: "/illustrations/v2/hamaca.svg", width: 637, height: 377 },
  documento: { src: "/illustrations/v2/doc.svg", width: 56, height: 62 },
  lavadora: { src: "/illustrations/v2/washer.svg", width: 47, height: 62 },
  calendario: { src: "/illustrations/v2/calendar.svg", width: 81, height: 62 },
  casa: { src: "/illustrations/v2/house.svg", width: 80, height: 62 },
  movil: { src: "/illustrations/v2/phoneman.svg", width: 220, height: 189 },
  calendarioGrande: { src: "/illustrations/v2/calendarbig.svg", width: 195, height: 170 },
  factura: { src: "/illustrations/v2/invoice.svg", width: 186, height: 170 },
  propiedad: { src: "/illustrations/v2/propiedad.svg", width: 143, height: 104 },
  hipoteca: { src: "/illustrations/v2/hipoteca.svg", width: 121, height: 104 },
  seguros: { src: "/illustrations/v2/seguros.svg", width: 114, height: 104 },
  equipos: { src: "/illustrations/v2/equipos.svg", width: 137, height: 104 },
  gastos: { src: "/illustrations/v2/gastos.svg", width: 128, height: 104 },
  vale: { src: "/illustrations/v2/vale.svg", width: 116, height: 104 },
};

export const avatars = [
  { src: "/illustrations/v2/mujer.svg", width: 36, height: 34 },
  { src: "/illustrations/v2/hombre.svg", width: 36, height: 34 },
  { src: "/illustrations/v2/mujer.svg", width: 36, height: 34 },
  { src: "/illustrations/v2/hombre.svg", width: 36, height: 34 },
];

// ---------------------------------------------------------------- Navegación
export const nav = {
  links: [
    { label: "Qué es", href: "#que-es" },
    { label: "Cómo funciona", href: "#dentro" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  cta: "Unirme a la lista",
  ctaShort: "Unirme",
};

// ---------------------------------------------------------------- Lista de espera
export const waitlist = {
  label: "Tu email",
  placeholder: "tu@email.com",
  button: "Apuntarme",
  sending: "Apuntándote…",
  heroNote: "Te avisamos cuando abramos. Nada más.",
  ctaNote: "Un solo email cuando abramos. Nada más.",
  success: "Listo. Te avisamos cuando abramos.",
  duplicate: "Ya estabas en la lista. Te avisaremos igual.",
  invalid: "Revisa el email, parece que falta algo.",
  error: "No hemos podido apuntarte. Prueba otra vez en un momento.",
};

// ---------------------------------------------------------------- Hero
export const hero = {
  eyebrow: "Lista de espera abierta",
  headline: ["Tu casa cabe", "en el móvil."],
  subtitle: "Escrituras, hipoteca, seguros, equipos y gastos. Todo lo que rodea a tu casa, en un solo sitio y siempre a mano.",
  proof: { count: "+48", text: "Diseñado junto a más de 50 propietarios." },
};

// ---------------------------------------------------------------- Qué es Hommi (texto que se revela con el scroll)
export type QueEsToken = string | { icon: "documento" | "lavadora" | "calendario" | "casa" };
export const queEs = {
  id: "que-es",
  eyebrow: "¿Qué es Hommi?",
  tokens: [
    "Hommi", "guarda", "en", "un", "solo", "sitio", { icon: "documento" },
    "las", "escrituras,", "los", "recibos,", { icon: "lavadora" },
    "las", "garantías", "de", "tus", "equipos,", { icon: "calendario" },
    "lo", "que", "pagas", "cada", "mes", { icon: "casa" },
    "y", "lo", "que", "ya", "es", "tuyo.", "A", "mano", "cuando", "lo", "necesitas.",
  ] as QueEsToken[],
};

// ---------------------------------------------------------------- En el día a día
export const diaADia = {
  eyebrow: "En el día a día",
  title: "Menos que recordar,\nmenos que buscar.",
  cards: [
    {
      illustration: "movil" as IllustrationKey,
      title: "La garantía, a mano cuando hace falta",
      text: "Si la lavadora falla, encuentra su factura, garantía y modelo en un mismo sitio. La información que necesitas para dar el siguiente paso.",
    },
    {
      illustration: "calendarioGrande" as IllustrationKey,
      title: "Los vencimientos, sin tener que recordarlo todo",
      text: "Seguros, garantías, revisiones… Recibe avisos de las fechas importantes de tu casa y decide qué hacer con tiempo.",
    },
    {
      illustration: "factura" as IllustrationKey,
      title: "Los gastos de casa, juntos y claros",
      text: "Luz, agua, seguros, IBI… Reúne tus gastos y consulta cuánto te cuesta tu casa, sin ir saltando de una factura a otra.",
    },
  ],
};

// ---------------------------------------------------------------- Dentro de Hommi
export type ScreenKey = "inicio" | "valor" | "docs";
export const dentro = {
  id: "dentro",
  eyebrow: "Dentro de Hommi",
  title: "Abres la app\ny lo ves todo.",
  steps: [
    {
      n: "01",
      title: "Tus próximos días",
      text: "IBI, comunidad, seguro del hogar. Lo que toca pagar, ordenado por fecha, para que nada te pille por sorpresa.",
      screen: "inicio" as ScreenKey,
      alt: "Pantalla de inicio de Hommi con el mapa de la casa y los próximos vencimientos",
    },
    {
      n: "02",
      title: "Lo que ya es tuyo",
      text: "Lo que pagaste por tu casa, lo que te queda de hipoteca y lo que gastas cada mes, de un vistazo.",
      screen: "valor" as ScreenKey,
      alt: "Pantalla de Hommi con lo que ya es tuyo (97.000 €) y los gastos de cada mes",
    },
    {
      n: "03",
      title: "Todos tus papeles, en orden",
      text: "Propiedad, hipoteca, seguro y reformas, cada cosa en su carpeta. Y las facturas y garantías de tus equipos, junto a cada uno.",
      screen: "docs" as ScreenKey,
      alt: "Pantalla de Hommi con las carpetas de documentos y los últimos añadidos",
    },
  ],
};

// ---------------------------------------------------------------- Todo lo que rodea a tu casa
export const todo = {
  eyebrow: "Todo en un sitio",
  title: "Mucho más\nque papeles.",
  items: [
    { title: "Tu propiedad", text: "Escrituras, nota simple, IBI y reformas. Cada papel en su carpeta.", illustration: "propiedad" as IllustrationKey },
    { title: "Tu hipoteca", text: "El préstamo, la cuota de cada mes y cuánto de tu casa ya es tuyo.", illustration: "hipoteca" as IllustrationKey },
    { title: "Tus seguros", text: "La póliza del hogar y cuándo se renueva, sin tener que buscarla.", illustration: "seguros" as IllustrationKey },
    { title: "Tus equipos", text: "La caldera, la lavadora, el aire. Con su factura, su manual y su garantía.", illustration: "equipos" as IllustrationKey },
    { title: "Tus gastos", text: "IBI, comunidad, luz o seguro. Lo que te cuesta tu casa cada mes.", illustration: "gastos" as IllustrationKey },
    { title: "Lo que vale", badge: "Próximamente", text: "Una estimación orientativa de lo que vale tu casa hoy.", illustration: "vale" as IllustrationKey },
  ],
};

// ---------------------------------------------------------------- Preguntas (acordeón; todas cerradas por defecto)
export const faq = {
  id: "preguntas",
  eyebrow: "Antes de apuntarte",
  title: "Preguntas\nfrecuentes",
  items: [
    { q: "¿Qué es Hommi?", a: "Una app para tener tu casa en el móvil: escrituras, hipoteca, seguros, equipos, gastos y lo que ya es tuyo, en un solo sitio." },
    { q: "¿Qué puedo guardar?", a: "Escrituras, nota simple, IBI, recibos, la póliza del seguro, la hipoteca, las reformas y las facturas, manuales y garantías de tus equipos. Haz una foto o sube un PDF." },
    { q: "¿Tengo que subirlo todo de golpe?", a: "No. Empieza por lo que tengas a mano y ve añadiendo el resto cuando lo encuentres o cuando llegue un recibo nuevo." },
    { q: "¿Mis datos están seguros?", a: "Las conexiones van cifradas, solo tú ves tu casa y puedes borrar tu cuenta, con todo lo que hay dentro, cuando quieras." },
    { q: "¿Cuándo sale?", a: "Estamos terminando la primera versión. Apúntate a la lista y serás de los primeros en probarla." },
    { q: "¿Funciona en Android?", a: "De momento, solo en iPhone. Android llegará más adelante; si te apuntas, te avisamos." },
    { q: "¿Cuánto cuesta?", a: "Probarla es gratis. Si más adelante hay planes de pago, te lo contaremos antes y con calma." },
  ],
};

// ---------------------------------------------------------------- CTA final
export const finalCta = {
  title: "Tu casa en orden",
  text: "Apúntate y te avisamos cuando abramos.",
};

// ---------------------------------------------------------------- Footer
export const footer = {
  descriptor: "Hommi · Tu casa en el móvil",
  columns: [
    {
      title: "Producto",
      links: [
        { label: "Qué es", href: "/#que-es" },
        { label: "Cómo funciona", href: "/#dentro" },
        { label: "Preguntas", href: "/#preguntas" },
      ],
    },
    { title: "Legal", links: [{ label: "Privacidad", href: "/privacidad" }] },
    { title: "Contacto", links: [{ label: "hola@hommi.es", href: "mailto:hola@hommi.es", muted: true }] },
  ],
  copyright: "© 2026 Hommi",
};
