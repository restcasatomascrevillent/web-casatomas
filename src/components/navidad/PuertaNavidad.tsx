import { Suspense, lazy, useEffect, useState } from "react";
import { useModoNavidad } from "@/hooks/useModoNavidad";
import { importarConRecarga } from "@/lib/recarga-por-version";

const ModoNavidad = lazy(importarConRecarga(() => import("./ModoNavidad")));

/**
 * Puerta del modo Navidad, montada en el layout de todas las páginas. Pesa
 * casi nada: decide si toca (fecha, `?navidad=`) y, solo entonces y cuando
 * el navegador está ocioso, descarga `ModoNavidad` (nieve, adornos y
 * galleta). Fuera de temporada ese chunk nunca se pide.
 */
const PuertaNavidad = () => {
  const activo = useModoNavidad();
  const [listo, setListo] = useState(false);

  useEffect(() => {
    if (!activo) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setListo(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setListo(true), 1200);
    return () => window.clearTimeout(id);
  }, [activo]);

  if (!activo || !listo) return null;
  return (
    <Suspense fallback={null}>
      <ModoNavidad />
    </Suspense>
  );
};

export default PuertaNavidad;
