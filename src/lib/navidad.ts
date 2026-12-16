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

/**
 * ¿El fondo del botón es claro (o transparente)? Ahí va la bola dorada; en los
 * botones dorados u oscuros, la de pizarra, para que contraste. Recibe el
 * `background-color` calculado (`rgb(…)` / `rgba(…)`).
 */
export const fondoClaro = (color: string): boolean => {
  const n = color.match(/[\d.]+/g)?.map(Number);
  if (!n || n.length < 3) return true;
  if (n.length >= 4 && n[3] < 0.5) return true;
  const [r, g, b] = n;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
};

/** Lo que baja la bola por debajo del botón (hilo + bola + sombra), en px. */
export const CAIDA_BOLA = 44;
/** Como mucho, estos px de hueco se añaden a una tarjeta para que quepa la bola. */
export const HUECO_MAXIMO = 40;

/**
 * Px que le faltan a una caja que recorta (`overflow: hidden`) para que la
 * bola que cuelga de un botón quepa entera: 0 si ya cabe, `null` si falta
 * tanto que es mejor dejar ese botón sin bola. `espacio` = px libres entre el
 * borde de abajo del botón y el de la caja.
 */
export const huecoQueFalta = (espacio: number): number | null => {
  const falta = Math.ceil(CAIDA_BOLA - espacio);
  if (falta <= 0) return 0;
  return falta <= HUECO_MAXIMO ? falta : null;
};
