/**
 * Dibujos de los adornos (SVG en línea, sin peticiones extra). Se usan como
 * `background-image` de un pseudo-elemento en `navidad.css`, así que los
 * botones no cambian de tamaño ni de texto.
 *
 * Aspecto de pegatina: cada dibujo lleva un borde blanco recortado alrededor
 * de la silueta (la misma forma pintada antes con un trazo blanco grueso) y
 * `navidad.css` le añade una sombra suave.
 */
const pegatina = (silueta: string, detalles = "") =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 48 48'>` +
      `<g fill='#fff' stroke='#fff' stroke-width='5' stroke-linejoin='round'>${silueta.replace(/fill='[^']*'/g, "")}</g>` +
      silueta +
      detalles +
      `</svg>`,
  )}")`;

/** Gorro de Papá Noel con la punta caída, borde de pelo y pompón. */
export const SVG_GORRO = pegatina(
  // Cuerpo rojo con la punta doblada hacia la derecha.
  "<path fill='#d4213d' d='M5 29 C6 17 13 7 23 6 C31 5.5 36 11 35.5 19 C35.3 22 34 24 32.5 25 C32 21 30.5 17.5 28 16 C29 20.5 29.5 25 29.5 29 Z'/>" +
    // Borde de pelo, ondulado.
    "<path fill='#ffffff' d='M3 28.5 C3 25.8 5 25 7 25.4 C8.5 24 10.8 24 12 25.2 C13.6 23.9 16 23.9 17.3 25.2 C18.8 23.9 21.2 23.9 22.6 25.2 C24 23.9 26.5 23.9 27.8 25.3 C30 24.8 32 26 32 28.6 C32 31.4 30 32.4 27.8 32 C26.4 33.3 24 33.3 22.6 32 C21.2 33.3 18.8 33.3 17.3 32 C16 33.3 13.6 33.3 12 32 C10.8 33.2 8.5 33.2 7 31.8 C5 32.3 3 31.3 3 28.5 Z'/>" +
    // Pompón.
    "<circle fill='#ffffff' cx='33' cy='27' r='4.6'/>",
  // Sombras y brillos (sin borde de pegatina).
  "<path fill='#a8142c' d='M28 16 C30.5 17.5 32 21 32.5 25 C33.5 24.3 34.4 23 34.9 21.4 C34 18.6 31.4 16.4 28 16 Z'/>" +
    "<path fill='#ffffff' opacity='.28' d='M10 22 C11.5 15 16 10 21.5 8.6 C17.5 11 14 15.5 12.5 22 Z'/>" +
    "<path fill='none' stroke='#e3e8ee' stroke-width='1' d='M6 30 C12 31 24 31 30 30'/>" +
    "<circle fill='#e3e8ee' cx='34.4' cy='28.6' r='1.8'/>",
);

/** Ramita de muérdago: dos pares de hojas, lazo rojo y tres bayas. */
export const SVG_MUERDAGO = pegatina(
  "<path fill='#3f9a52' d='M20 20 C14 10 5 9 4.5 15 C4 21 12.5 23 20 20 Z'/>" +
    "<path fill='#2f7d41' d='M20 20 C26 10 35 9 35.5 15 C36 21 27.5 23 20 20 Z'/>" +
    "<path fill='#4cae5f' d='M20 18 C17 9.5 19 3.5 22.5 4.5 C26 5.5 24.5 13 20 18 Z'/>" +
    "<path fill='#d4213d' d='M20 17 C16.5 13.5 12.5 14.5 13.5 17.5 C14.3 19.8 17.5 19.4 20 17.8 C22.5 19.4 25.7 19.8 26.5 17.5 C27.5 14.5 23.5 13.5 20 17 Z'/>" +
    "<circle fill='#e0283f' cx='16.6' cy='23.6' r='3.6'/><circle fill='#e0283f' cx='23.4' cy='23.6' r='3.6'/><circle fill='#e0283f' cx='20' cy='29' r='3.6'/>",
  "<path fill='none' stroke='#2a6b38' stroke-width='.9' stroke-linecap='round' d='M19 19.5 C14.5 15.5 10.5 14.6 7.5 15.3 M21 19.5 C25.5 15.5 29.5 14.6 32.5 15.3 M20.4 16.8 C21 12 21.6 8.6 22.4 6.5'/>" +
    "<circle fill='#b5162f' cx='20' cy='17.2' r='1.6'/>" +
    "<circle fill='#fff' opacity='.75' cx='15.4' cy='22.4' r='1.1'/><circle fill='#fff' opacity='.75' cx='22.2' cy='22.4' r='1.1'/><circle fill='#fff' opacity='.75' cx='18.8' cy='27.8' r='1.1'/>",
);

/** Arbolito con estrella, bolas y espumillón. */
export const SVG_ARBOL = pegatina(
  "<rect fill='#8a5a33' x='17' y='31' width='6' height='5.5' rx='1.4'/>" +
    "<path fill='#2f8a45' d='M20 6 C22 10 26 14.5 29.5 16 C27.5 16.8 26 17 24.5 17 C27 20.5 31 23.5 34.5 24.5 C31.5 26 28 26 25.5 25.6 C28 28.5 32 31 36 31.6 C31 33 9 33 4 31.6 C8 31 12 28.5 14.5 25.6 C12 26 8.5 26 5.5 24.5 C9 23.5 13 20.5 15.5 17 C14 17 12.5 16.8 10.5 16 C14 14.5 18 10 20 6 Z'/>" +
    "<path fill='#f6c445' d='M20 -0.5 L21.7 3.2 L25.6 3.6 L22.6 6.2 L23.5 10.1 L20 8.1 L16.5 10.1 L17.4 6.2 L14.4 3.6 L18.3 3.2 Z'/>",
  "<path fill='#257238' d='M20 6 C22 10 26 14.5 29.5 16 C27.5 16.8 26 17 24.5 17 C27 20.5 31 23.5 34.5 24.5 C31.5 26 28 26 25.5 25.6 C28 28.5 32 31 36 31.6 C31 33 24 33.2 20 33.2 Z'/>" +
    "<path fill='none' stroke='#f6c445' stroke-width='1.3' stroke-linecap='round' d='M13.5 19.5 C17 21 21.5 20.5 25.5 18.6 M10.5 27.6 C16 29.6 24 29 29.5 26.4'/>" +
    "<circle fill='#e0283f' cx='16' cy='15.5' r='1.7'/><circle fill='#4aa3df' cx='23.5' cy='23' r='1.7'/>" +
    "<circle fill='#e0283f' cx='13' cy='24.5' r='1.7'/><circle fill='#f6c445' cx='27' cy='30' r='1.6'/><circle fill='#4aa3df' cx='17.5' cy='30.4' r='1.6'/>",
);
