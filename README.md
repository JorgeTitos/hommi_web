# Hommi · landing

Landing de la lista de espera de Hommi (Next.js, App Router, Tailwind).

- Copy e imágenes: `content/landing.ts`
- Nombre de la marca: `lib/brand.ts`
- Tokens del design system: `styles/tokens.source.json` → `npm run tokens` genera `styles/tokens.css`
- Pantallas del iPhone: sustituir los archivos de `public/mockups/` (mismo nombre, proporción 390×844)
- Lista de espera: `app/api/waitlist/route.ts` + `google-apps-script/waitlist.gs`
- Variables de entorno: copiar `.env.example` a `.env.local` y rellenar

```bash
npm install
npm run dev
```
