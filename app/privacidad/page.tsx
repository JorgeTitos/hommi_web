import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad · Hommi" };

export default function Page() {
  return (
    <LegalPage
      title="Política de privacidad"
      intro="TODO: texto introductorio, en lenguaje claro. Se redactará aparte."
      sections={[
        { heading: "Quién es el responsable", body: ["TODO: identidad, NIF, domicilio y contacto del responsable. No inventar datos."] },
        { heading: "Qué datos recogemos", body: ["TODO: confirmar y redactar. Hoy la lista de espera guarda el email y la fecha y hora de registro."] },
        { heading: "Para qué los usamos", body: ["TODO: confirmar finalidad (avisar del lanzamiento)."] },
        { heading: "Base legal y conservación", body: ["TODO: base jurídica y plazo de conservación."] },
        { heading: "Con quién los compartimos", body: ["TODO: confirmar encargados del tratamiento (por ejemplo, Google Sheets y PostHog) y transferencias internacionales."] },
        { heading: "Tus derechos", body: ["TODO: acceso, rectificación, supresión y demás derechos, y cómo ejercerlos."] },
      ]}
    />
  );
}
