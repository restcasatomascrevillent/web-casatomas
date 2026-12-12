/**
 * Bolas de Navidad que cuelgan de los botones (SVG en línea, sin peticiones
 * extra), con los colores de la web: dorado tostado (`--accent`, el de
 * «Reservar mesa») y gris pizarra (`--primary`), con remates en oro claro y
 * crema. Se usan como `background-image` de un pseudo-elemento en
 * `navidad.css`, así que los botones no cambian de tamaño ni de texto.
 */
const bola = (id: string, claro: string, base: string, oscuro: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 48'>` +
      `<defs><radialGradient id='${id}' cx='38%' cy='34%' r='70%'>` +
      `<stop offset='0' stop-color='${claro}'/><stop offset='.55' stop-color='${base}'/><stop offset='1' stop-color='${oscuro}'/>` +
      `</radialGradient></defs>` +
      // Hilo y enganche.
      `<line x1='16' y1='0' x2='16' y2='13' stroke='#c9a24a' stroke-width='1'/>` +
      `<circle cx='16' cy='13.2' r='1.8' fill='none' stroke='#c9a24a' stroke-width='1'/>` +
      // Bola.
      `<circle cx='16' cy='32' r='13' fill='url(#${id})'/>` +
      // Franja crema con puntitos, como un remate de vajilla.
      `<path d='M3.4 30 C10 33 22 33 28.6 30 L28.9 33.4 C22 36.4 10 36.4 3.1 33.4 Z' fill='#f4ead7' opacity='.92'/>` +
      `<circle cx='9' cy='33.1' r='.75' fill='${oscuro}'/><circle cx='16' cy='34' r='.75' fill='${oscuro}'/><circle cx='23' cy='33.1' r='.75' fill='${oscuro}'/>` +
      // Brillo.
      `<ellipse cx='11' cy='25.5' rx='2.6' ry='4.2' fill='#fff' opacity='.35' transform='rotate(-28 11 25.5)'/>` +
      // Tapón dorado.
      `<rect x='12.4' y='15' width='7.2' height='5' rx='1.2' fill='#d9b25c'/>` +
      `<rect x='12.4' y='17.4' width='7.2' height='.9' fill='#a8853a'/>` +
      `</svg>`,
  )}")`;

/** Bola dorada: el dorado tostado de los botones principales. */
export const SVG_BOLA_DORADA = bola("d", "#d2a650", "#8f6a25", "#5e4415");

/** Bola de pizarra: el gris oscuro de los textos y el pie de la web. */
export const SVG_BOLA_PIZARRA = bola("p", "#7d8893", "#3a4148", "#22272c");
