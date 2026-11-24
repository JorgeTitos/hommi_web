# Hommi · landing

Landing de la lista de espera de Hommi (Next.js, App Router, Tailwind).

- Copy e imágenes: `content/landing.ts`
- Nombre de la marca: `lib/brand.ts`
- Tokens del design system: `styles/tokens.source.json` → `npm run tokens` genera `styles/tokens.css`
- Pantallas del iPhone: sustituir los archivos de `public/mockups/` (mismo nombre, proporción 390×844)
- Lista de espera: `app/api/waitlist/route.ts` + `google-apps-script/waitlist.gs`
- Variables de entorno: copiar `.env.example` a `.env.local` y rellenar

## /empresas (web para empresas)

- Copy: `content/empresas.ts` (literal del Figma, con marcas `TODO validar`, `TODO legal` y `TODO copy`). Página: `app/empresas/page.tsx` y `components/empresas/`.
- Movimiento: `styles/empresas.css` (con movimiento reducido todo aparece directamente) y Motion en los componentes.
- Selector Particulares / Empresas (fijo, abajo): `components/WebSelector.tsx`, montado en el layout raíz.
- Modal «Reservar demo» (dos pasos): `components/DemoModal.tsx`; lo abren los botones a través de `DemoModalProvider`. `?segmento=promotoras|alquiler|servicios` abre esa pestaña de «Solución» y preselecciona el sector.
- Leads: `app/api/empresas/route.ts` → el mismo Apps Script y las mismas variables que la lista de espera, con la acción `empresas`, que escribe en la pestaña «Demos empresas». Para desplegar el script: `google-apps-script/DESPLEGAR.md`.
- Sitemap y robots: `app/sitemap.ts` y `app/robots.ts`; el dominio sale de `lib/site.ts` (`NEXT_PUBLIC_SITE_URL`).

```bash
npm install
npm run dev
```
