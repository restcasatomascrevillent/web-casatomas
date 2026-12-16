import { useEffect, useState } from "react";
import { NAVIDAD_APAGADA_EN_BUILD, enTemporadaNavidad, leerParamNavidad } from "@/lib/navidad";

const CLAVE_SESION = "casa-tomas:navidad";

const leerGuardado = (): boolean | null => {
  try {
    const v = sessionStorage.getItem(CLAVE_SESION);
    return v === "1" ? true : v === "0" ? false : null;
  } catch {
    return null;
  }
};

const guardar = (activo: boolean) => {
  try {
    sessionStorage.setItem(CLAVE_SESION, activo ? "1" : "0");
  } catch {
    // Sin sessionStorage: vale solo para esta página.
  }
};

/**
 * ¿Está encendido el modo Navidad? (reglas en `src/lib/navidad.ts`).
 * Empieza en `false`, igual en el prerender y en la hidratación; la fecha, la
 * URL y `sessionStorage` se leen en un efecto, tras montar.
 */
export const useModoNavidad = (): boolean => {
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (NAVIDAD_APAGADA_EN_BUILD) return;
    const pedido = leerParamNavidad(window.location.search);
    if (pedido !== null) guardar(pedido);
    setActivo(pedido ?? leerGuardado() ?? enTemporadaNavidad(new Date()));
  }, []);

  return activo;
};
