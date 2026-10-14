import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Aviso legal · Hommi" };

export default function Page() {
  return (
    <LegalPage
      title="Aviso legal"
      intro="TODO: texto introductorio. Se redactará aparte."
      sections={[
        { heading: "Titular del sitio web", body: ["TODO: denominación, NIF, domicilio y contacto. No inventar datos."] },
        { heading: "Condiciones de uso", body: ["TODO: redactar."] },
        { heading: "Propiedad intelectual", body: ["TODO: redactar (marca, textos e ilustraciones)."] },
        { heading: "Responsabilidad", body: ["TODO: redactar."] },
        { heading: "Legislación aplicable", body: ["TODO: redactar."] },
      ]}
    />
  );
}
