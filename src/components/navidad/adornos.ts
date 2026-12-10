/**
 * Dibujos de los adornos (SVG en línea, sin peticiones extra). Se usan como
 * `background-image` de un pseudo-elemento en `navidad.css`, así que los
 * botones no cambian de tamaño ni de texto.
 */
const svg = (contenido: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>${contenido}</svg>`,
  )}")`;

export const SVG_GORRO = svg(
  "<path d='M6 23 C7 14 12 7 19 6 C24 5.5 28 9 27.5 14.5 L24.5 12.5 C23.5 17 23 20.5 23 23 Z' fill='#c8102e'/>" +
    "<path d='M19 6 C24 5.5 28 9 27.5 14.5 L26 13.5 C26 10 23.5 7.5 19 6Z' fill='#a50d26'/>" +
    "<rect x='3.5' y='21.5' width='23' height='6' rx='3' fill='#fff' stroke='#d9d9d9' stroke-width='.8'/>" +
    "<circle cx='27.5' cy='15.5' r='3.3' fill='#fff' stroke='#d9d9d9' stroke-width='.8'/>",
);

export const SVG_MUERDAGO = svg(
  "<path d='M16 15 C11 5 3 6 3.5 11.5 C4 17 11 17.5 16 15Z' fill='#3d8b4a'/>" +
    "<path d='M16 15 C21 5 29 6 28.5 11.5 C28 17 21 17.5 16 15Z' fill='#2e6e3a'/>" +
    "<path d='M16 15 C12 10 8 9.5 6 11' stroke='#2a5e33' stroke-width='.8' fill='none'/>" +
    "<path d='M16 15 C20 10 24 9.5 26 11' stroke='#1f4d29' stroke-width='.8' fill='none'/>" +
    "<circle cx='13.2' cy='18' r='3' fill='#d62839'/><circle cx='18.8' cy='18' r='3' fill='#c8102e'/>" +
    "<circle cx='16' cy='22.3' r='3' fill='#e03a4a'/>" +
    "<circle cx='12.3' cy='17' r='.9' fill='#fff' opacity='.7'/><circle cx='17.9' cy='17' r='.9' fill='#fff' opacity='.7'/>" +
    "<circle cx='15.1' cy='21.3' r='.9' fill='#fff' opacity='.7'/>",
);

export const SVG_ARBOL = svg(
  "<rect x='14' y='25' width='4' height='5' rx='1' fill='#7a4a24'/>" +
    "<path d='M16 5 L25 17 H20.5 L27 26 H5 L11.5 17 H7 Z' fill='#2e7d3c'/>" +
    "<path d='M16 5 L25 17 H20.5 L27 26 H16 Z' fill='#256a32'/>" +
    "<circle cx='12' cy='21' r='1.4' fill='#e03a4a'/><circle cx='19.5' cy='22.5' r='1.4' fill='#f2c14e'/>" +
    "<circle cx='17' cy='14' r='1.3' fill='#e03a4a'/><circle cx='13.5' cy='15.5' r='1.2' fill='#f2c14e'/>" +
    "<path d='M16 1.2 L17.1 3.6 L19.7 3.8 L17.7 5.5 L18.3 8 L16 6.7 L13.7 8 L14.3 5.5 L12.3 3.8 L14.9 3.6 Z' fill='#f2c14e'/>",
);
