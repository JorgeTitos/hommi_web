"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

/** Botón que abre el modal «Reservar demo»; se guarda en la hoja (columna «origen»). */
export type DemoOrigin = "nav" | "hero" | "preguntas" | "piloto";

type DemoModalState = {
  open: boolean;
  origin: DemoOrigin | null;
  openDemo: (origin: DemoOrigin) => void;
  closeDemo: () => void;
};

const DemoModalContext = createContext<DemoModalState | null>(null);

/**
 * Estado del modal «Reservar demo». Vive en el layout raíz porque el selector Particulares / Empresas
 * necesita saber si el modal está abierto para ocultarse. El modal en sí se monta en /empresas.
 */
export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<DemoOrigin | null>(null);
  const openDemo = useCallback((o: DemoOrigin) => { setOrigin(o); setOpen(true); }, []);
  const closeDemo = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, origin, openDemo, closeDemo }), [open, origin, openDemo, closeDemo]);
  return <DemoModalContext.Provider value={value}>{children}</DemoModalContext.Provider>;
}

export function useDemoModal(): DemoModalState {
  const ctx = useContext(DemoModalContext);
  if (!ctx) throw new Error("useDemoModal debe usarse dentro de <DemoModalProvider>");
  return ctx;
}
