// Texto de la política de privacidad (tomado del Figma «Legales · Privacidad»).
// Cada apartado es una lista de bloques: párrafos («p») y listas con viñetas («ul»).

export type Block = { p: string } | { ul: string[] };
export type Section = { n: string; title: string; blocks: Block[] };

export const privacidad = {
  eyebrow: "Legal",
  title: "Política de privacidad",
  updated: "Última actualización: 17 de noviembre de 2026",
  intro:
    "En Hommi guardas cosas importantes de tu casa. Por eso queremos contarte, sin letra pequeña, qué datos tratamos, para qué y qué puedes hacer con ellos. Esta política cubre la web hommi.es y la app Hommi.",
  sections: [
    {
      n: "01",
      title: "Quién es el responsable",
      blocks: [
        { p: "El responsable de tus datos es Jorge Titos Aguilar, con NIF 77388435J y domicilio en calle María Pedraza, 22, 28039 Madrid. Para cualquier cosa sobre tu privacidad, escríbenos a hola@hommi.es." },
      ],
    },
    {
      n: "02",
      title: "Qué datos tratamos",
      blocks: [
        { p: "Si te apuntas a la lista de espera, solo tu email." },
        { p: "Si usas la app:" },
        {
          ul: [
            "Tu cuenta: nombre, apellidos y el email que te facilita Apple al iniciar sesión.",
            "Tu casa: dirección, código postal, tipo de vivienda, uso, metros, habitaciones, baños y plazas de garaje.",
            "Lo que ya es tuyo: precio de compra y lo que te queda de hipoteca.",
            "Tus documentos y lo que contienen: escrituras, recibos, pólizas, facturas y garantías.",
            "Tus equipos y tus gastos.",
          ],
        },
        { p: "Si nos escribes, tu email y lo que nos cuentes. Solo te pedimos lo que necesitamos y siempre te decimos para qué." },
      ],
    },
    {
      n: "03",
      title: "Para qué los usamos",
      blocks: [
        {
          ul: [
            "Avisarte cuando lancemos Hommi, si te has apuntado a la lista.",
            "Darte el servicio: guardar y ordenar tus documentos, sacar fechas e importes, y enseñarte tus gastos, tus próximos pagos y lo que ya es tuyo.",
            "Responderte cuando nos escribes.",
            "Mantener tu cuenta segura.",
          ],
        },
        { p: "No vendemos tus datos, no los usamos para publicidad y no tomamos decisiones automáticas sobre ti." },
      ],
    },
    {
      n: "04",
      title: "Quién ve tus documentos",
      blocks: [
        { p: "En esta primera versión, una persona del equipo de Hommi revisa cada documento que subes para clasificarlo y sacar sus datos. Mientras tanto, lo verás «En revisión»." },
        { p: "Solo lo miramos para eso y con total confidencialidad. Nadie más tiene acceso a tu casa." },
      ],
    },
    {
      n: "05",
      title: "Por qué podemos usarlos",
      blocks: [
        {
          ul: [
            "Lista de espera: tu consentimiento al apuntarte. Puedes retirarlo cuando quieras.",
            "App: porque son necesarios para darte el servicio que nos pides al crear tu cuenta.",
            "Mensajes: porque nos has escrito y esperas respuesta.",
          ],
        },
      ],
    },
    {
      n: "06",
      title: "Cuánto tiempo los guardamos",
      blocks: [
        {
          ul: [
            "Lista de espera: hasta el lanzamiento. Después borramos los emails.",
            "App: mientras tengas tu cuenta. Si la borras, se borra todo lo que hay dentro.",
            "Mensajes: lo necesario para responderte.",
          ],
        },
        { p: "Cuando borras tu cuenta, eliminamos al momento tus datos y tus documentos. Las copias de seguridad se borran solas en un máximo de 30 días. Algunos datos pueden conservarse bloqueados más tiempo solo si una ley nos obliga." },
      ],
    },
    {
      n: "07",
      title: "Con quién los compartimos",
      blocks: [
        { p: "No cedemos tus datos a nadie, salvo que una ley nos obligue. Para que Hommi funcione usamos estos proveedores, que solo tratan tus datos siguiendo nuestras instrucciones:" },
        {
          ul: [
            "Vercel: aloja la web.",
            "Google: guarda los emails de la lista de espera (Google Sheets) y nos permite escribirte (Gmail).",
            "Supabase: guarda los datos y los documentos de la app.",
            "Apple: inicio de sesión con Apple, App Store y el mapa de tu barrio.",
          ],
        },
      ],
    },
    {
      n: "08",
      title: "Si tus datos salen de la UE",
      blocks: [
        { p: "Los datos y documentos de la app se guardan en servidores de Supabase en Irlanda, dentro de la Unión Europea. Algunos proveedores son de Estados Unidos (Google, Apple y Vercel). Cuando tus datos salen de la Unión Europea, lo hacen con las garantías que exige la ley, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea." },
      ],
    },
    {
      n: "09",
      title: "Cómo los protegemos",
      blocks: [
        { p: "Las conexiones van cifradas, el acceso a tus datos está limitado a quien lo necesita para darte el servicio y nuestros proveedores guardan la información cifrada." },
      ],
    },
    {
      n: "10",
      title: "Tus derechos",
      blocks: [
        { p: "Puedes pedirnos en cualquier momento ver tus datos, corregirlos, borrarlos, llevártelos, limitar su uso u oponerte a él. También puedes retirar tu consentimiento. Escríbenos a hola@hommi.es y te respondemos en un mes como máximo." },
        { p: "Además, puedes borrar tu cuenta tú mismo desde Perfil, en la app." },
      ],
    },
    {
      n: "11",
      title: "Edad mínima",
      blocks: [{ p: "Para usar Hommi tienes que tener al menos 14 años, la edad mínima que fija la ley en España para dar tu consentimiento." }],
    },
    {
      n: "12",
      title: "Cookies",
      blocks: [{ p: "Ahora mismo la web no usa cookies ni herramientas de analítica. Si eso cambia, lo contaremos aquí y te pediremos permiso cuando haga falta." }],
    },
    {
      n: "13",
      title: "Cambios en esta política",
      blocks: [{ p: "Si cambiamos algo importante, lo actualizaremos aquí y, si tienes cuenta o estás en la lista de espera, te avisaremos." }],
    },
  ] as Section[],
};
