import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { BRAND_TITLE } from "@/lib/brand";
import "./globals.css";

// Fraunces con los ejes SOFT y WONK (fuente variable); se usa siempre en peso 400.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], display: "swap" });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const description =
  "Escrituras, facturas, garantías, gastos y mucho más en un solo sitio. Apúntate a la lista de espera de Hommi.";

// URL pública para que las imágenes de vista previa (Open Graph) tengan dirección absoluta.
// En Vercel se toma del dominio de producción; en local, de localhost.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: BRAND_TITLE,
  description,
  openGraph: {
    title: BRAND_TITLE,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Hommi",
    // La imagen para compartir es app/opengraph-image.jpg (1200×630), que Next añade solo.
  },
  twitter: { card: "summary_large_image", title: BRAND_TITLE, description },
};

export const viewport: Viewport = { themeColor: "#F3F1EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        {children}
      </body>
    </html>
  );
}
