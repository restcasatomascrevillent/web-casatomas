/**
 * Modo Navidad de la web pública: nieve, adornos pequeños en los botones y
 * una galleta de jengibre que se asoma de vez en cuando (ver
 * `src/components/navidad/`).
 *
 * Cuándo se enciende:
 * - Solo en temporada: del 1 de diciembre al 6 de enero (Reyes), ambos
 *   incluidos, con la fecha del navegador del visitante.
 * - `VITE_MODO_NAVIDAD="false"` lo apaga del todo en el build (por si el
 *   dueño no lo quiere un año); cualquier otro valor o sin definir = por fecha.
 * - Para probarlo fuera de temporada: `?navidad=1` en cualquier página (se
 *   recuerda en la sesión del navegador); `?navidad=0` lo apaga y lo olvida.
 *
 * Todo se decide en el cliente tras montar: el HTML del SSG no cambia y
 * Google no ve nada distinto.
 */

export const NAVIDAD_APAGADA_EN_BUILD: boolean = import.meta.env.VITE_MODO_NAVIDAD === "false";

/** Parámetro de la URL que fuerza el modo Navidad (1) o lo apaga (0). */
export const PARAM_NAVIDAD = "navidad";

/** ¿Cae `fecha` entre el 1 de diciembre y el 6 de enero (incluidos)? */
export const enTemporadaNavidad = (fecha: Date): boolean => {
  const mes = fecha.getMonth(); // 0 = enero, 11 = diciembre
  if (mes === 11) return true;
  return mes === 0 && fecha.getDate() <= 6;
};

/** `true` si la URL pide encenderlo, `false` si pide apagarlo, `null` si no dice nada. */
export const leerParamNavidad = (search: string): boolean | null => {
  const valor = new URLSearchParams(search).get(PARAM_NAVIDAD);
  if (valor === "1") return true;
  if (valor === "0") return false;
  return null;
};

/** Adornos que se reparten entre los botones, en este orden. */
export const ADORNOS = ["gorro", "muerdago", "arbol"] as const;
export type Adorno = (typeof ADORNOS)[number];

/** Adorno del botón número `indice` (0, 1, 2…), en ciclo. */
export const adornoPara = (indice: number): Adorno => ADORNOS[indice % ADORNOS.length];
