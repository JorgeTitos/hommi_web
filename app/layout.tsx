import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DemoModalProvider } from "@/components/DemoModalProvider";
import { WebSelector } from "@/components/WebSelector";
import { BRAND_TITLE } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const description =
  "Escrituras, facturas, garantías, gastos y mucho más en un solo sitio. Apúntate a la lista de espera de Hommi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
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

// viewportFit "cover": necesario para que env(safe-area-inset-bottom) funcione en el selector fijo (iPhone).
export const viewport: Viewport = { themeColor: "#F3F1EA", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        <DemoModalProvider>
          {children}
          <WebSelector />
        </DemoModalProvider>
      </body>
    </html>
  );
}
