import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookies · Hommi" };

export default function Page() {
  return (
    <LegalPage
      title="Cookies"
      intro="TODO: texto introductorio. Se redactará aparte."
      sections={[
        { heading: "Qué son las cookies", body: ["TODO: redactar."] },
        { heading: "Cookies que usamos", body: ["TODO: tabla con nombre, finalidad, duración y proveedor. Hoy solo se usan cookies de medición (PostHog) y solo si las aceptas."] },
        { heading: "Cómo cambiar tu elección", body: ["Puedes aceptarlas o rechazarlas en cualquier momento con este botón."] },
      ]}
    >
      <CookieSettingsButton />
    </LegalPage>
  );
}
