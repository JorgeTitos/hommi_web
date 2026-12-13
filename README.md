# Hommi · web

**Tu casa cabe en el móvil.** Hommi reúne todo lo que rodea a una vivienda (escrituras, hipoteca, seguros, garantías de los equipos y gastos) en una sola app, siempre a mano.

Este repositorio es la web de Hommi, en producción en **[hommi.es](https://www.hommi.es)**:

- **Particulares**: landing con lista de espera para validar el interés antes de lanzar la app de iOS.
- **Empresas** (`/empresas`): web para promotoras, gestoras de alquiler y empresas de servicios, con un formulario para reservar una demo.

![Hommi](app/opengraph-image.jpg)

## Qué hice

Diseñé y construí el producto de principio a fin: la propuesta de valor, el diseño en Figma, el design system y el código de esta web.

- **Del Figma al código con tokens**: colores, tipografías y espaciados salen de `styles/tokens.source.json`, y un script los convierte en variables CSS (`npm run tokens`). Diseño y código comparten la misma fuente de verdad.
- **Contenido separado de los componentes**: todo el copy vive en `content/`, así que cambiar un texto no obliga a tocar el código.
- **Validación antes de construir**: el copy de `/empresas` marca con `TODO validar` lo que la página promete y la app aún no hace. Esas promesas se contrastan en las demos con clientes antes de desarrollarlas.
- **Lista de espera y leads sin backend propio**: los formularios llaman a una ruta de Next.js que valida los datos y los guarda en Google Sheets mediante Apps Script, protegido con un token secreto.
- **Accesible y cuidada en el detalle**: animaciones con Motion que respetan "reducir movimiento", sitemap, robots y metadatos para compartir en redes.

**Stack:** Next.js (App Router) · React · TypeScript · Tailwind CSS · Motion · Google Apps Script · Vercel

## Estructura

| Dónde | Qué hay |
|---|---|
| `content/landing.ts`, `content/empresas.ts` | Todo el copy y las rutas de imágenes |
| `styles/tokens.source.json` | Tokens del design system (fuente) |
| `components/` | Componentes de la landing y de `/empresas` |
| `app/api/waitlist`, `app/api/empresas` | Rutas que reciben la lista de espera y las demos |
| `google-apps-script/` | Script que guarda los datos en Google Sheets y cómo desplegarlo |
| `public/mockups/` | Capturas de la app (proporción 390×844) |

## Arrancar en local

```bash
npm install
cp .env.example .env.local   # y rellena las variables
npm run dev                  # http://localhost:3000
```

Sin las variables de entorno la web funciona igual; solo los formularios no envían datos.

## Notas de desarrollo

- **Marca**: el nombre sale de `lib/brand.ts`; el dominio, de `lib/site.ts` (`NEXT_PUBLIC_SITE_URL`).
- **Selector Particulares / Empresas** (fijo, abajo): `components/WebSelector.tsx`, montado en el layout raíz.
- **Modal «Reservar demo»** (dos pasos): `components/DemoModal.tsx`, abierto desde `DemoModalProvider`. `?segmento=promotoras|alquiler|servicios` abre esa pestaña y preselecciona el sector.
- **Leads de empresas**: `app/api/empresas/route.ts` usa el mismo Apps Script que la lista de espera, con la acción `empresas` (pestaña «Demos empresas»). Para desplegar el script: `google-apps-script/DESPLEGAR.md`.
- **Movimiento**: `styles/empresas.css` y Motion en los componentes; con movimiento reducido todo aparece directamente.
