import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { BRAND_TITLE } from "@/lib/brand";
import "./globals.css";

// Fraunces con los ejes SOFT y WONK (fuente variable); se usa siempre en peso 400.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], display: "swap" });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const description =
  "Escrituras, facturas, garantías, gastos y lo que vale tu casa, en un solo sitio. Apúntate a la lista de espera de Hommi.";

export const metadata: Metadata = {
  title: BRAND_TITLE,
  description,
  openGraph: {
    title: BRAND_TITLE,
    description,
    locale: "es_ES",
    type: "website",
    // TODO: imagen Open Graph (1200×630) en /public/og.png
  },
};

export const viewport: Viewport = { themeColor: "#F3F1EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        {children}
        <Analytics />
        <CookieBanner />
      </body>
    </html>
  );
}
