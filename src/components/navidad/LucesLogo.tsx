import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Árbol de Navidad de luces alrededor del emblema del logo del hero: el cable
 * dibuja un abeto (dos costados de cuatro pisos de ramas curvadas, abierto
 * por abajo) con una estrella dorada en la punta. El logo queda debajo,
 * entero y a la vista. Las bombillas parpadean despacio y la estrella
 * centellea (todo quieto con «reducir movimiento» o con la nieve parada).
 *
 * No toca `Hero.tsx`: se pinta en un portal dentro de `.hero-cabecera`,
 * encima del `<img class="hero-logo">` y con su mismo tamaño, así que el logo
 * (la imagen LCP de la portada) no cambia ni se mueve. Decorativa: sin clics
 * y oculta a los lectores de pantalla.
 */

// Coordenadas en «píxeles del logo» (el SVG del logo mide 448 × 308 en
// escritorio y escala igual en móvil). Emblema: centro y radio medidos sobre
// la imagen.
const ANCHO = 448;
const ALTO = 308;
const CX = 224;
const CY = 88;
const R_EMBLEMA = 74;

const COLORES = ["#ff3b4e", "#ffc93c", "#3ddc6a", "#4cb2ff", "#ff8bd0", "#fff2c4"];

/** Punta del árbol (donde va la estrella), un poco por encima del emblema. */
const PUNTA = { x: CX, y: -20 };

/**
 * Costado izquierdo del abeto, de la punta a la base, en cuatro pisos de ramas
 * (punta de rama → entrante → punta de rama…). El derecho es su reflejo. Los
 * entrantes quedan fuera del emblema redondo para no taparlo, y la última
 * punta, por encima de «Casa Tomás».
 */
const COSTADO_IZQ = [
  { x: 118, y: 36 },
  { x: 153, y: 30 },
  { x: 80, y: 82 },
  { x: 133, y: 75 },
  { x: 46, y: 126 },
  { x: 138, y: 118 },
  { x: 12, y: 162 },
];

type Punto = { x: number; y: number };

/**
 * Un costado como curvas de SVG: cada rama baja combada, como una rama de
 * abeto que cae, y remata con la punta un poco hacia arriba; el entrante
 * vuelve hacia el tronco con una curva corta.
 */
const trazarCostado = (puntos: Punto[]): string => {
  let d = `M${PUNTA.x} ${PUNTA.y}`;
  let desde: Punto = PUNTA;
  puntos.forEach((hasta, i) => {
    if (i % 2 === 0) {
      // La primera rama, la de la estrella, se abomba un poco hacia fuera:
      // deja aire sobre el emblema para colgar más luces bajo la estrella.
      const comba = i === 0 ? -9 : 10;
      const c1 = { x: desde.x + 0.35 * (hasta.x - desde.x), y: desde.y + 0.35 * (hasta.y - desde.y) + comba };
      const c2 = { x: hasta.x + 0.22 * (desde.x - hasta.x), y: hasta.y + (i === 0 ? 2 : 11) };
      d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${hasta.x} ${hasta.y}`;
    } else {
      d += ` Q${(desde.x + hasta.x) / 2} ${Math.max(desde.y, hasta.y) + 6} ${hasta.x} ${hasta.y}`;
    }
    desde = hasta;
  });
  return d;
};

/** El cable: los dos costados bajan desde la estrella; abajo queda abierto. */
const trazarCable = (): string =>
  `${trazarCostado(COSTADO_IZQ)} ${trazarCostado(COSTADO_IZQ.map((p) => ({ x: ANCHO - p.x, y: p.y })))}`;

const CABLE = trazarCable();

/** Estrella de cinco puntas centrada en (0, 0). */
const ESTRELLA = (() => {
  const puntos: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 15 : 6.4;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    puntos.push(`${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${puntos.join(" L")} Z`;
})();

/** Tamaño de bombillas y estrella según el ancho del logo en pantalla. */
const escalaBombillas = (ancho: number) => 1.1 * Math.min(1.5, Math.pow(ANCHO / Math.max(ancho, 1), 0.4));

type Bombilla = { x: number; y: number; color: string; giro: number; retraso: number };

type Caja = { left: number; top: number; width: number; height: number };

const LucesLogo = () => {
  const [destino, setDestino] = useState<{ cabecera: HTMLElement; logo: HTMLImageElement } | null>(null);
  const [caja, setCaja] = useState<Caja | null>(null);
  const [bombillas, setBombillas] = useState<Bombilla[]>([]);
  const cableRef = useRef<SVGPathElement>(null);
  const escalaHecha = useRef(0);

  // Busca el logo (solo existe en la portada) y vuelve a mirar al navegar.
  useEffect(() => {
    const buscar = () => {
      const logo = document.querySelector<HTMLImageElement>(".hero-logo");
      const cabecera = logo?.closest<HTMLElement>(".hero-cabecera");
      setDestino((antes) =>
        logo && cabecera ? (antes?.logo === logo ? antes : { cabecera, logo }) : null,
      );
    };
    buscar();
    let espera = 0;
    const observador = new MutationObserver(() => {
      window.clearTimeout(espera);
      espera = window.setTimeout(buscar, 300);
    });
    observador.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(espera);
      observador.disconnect();
    };
  }, []);

  // Sigue el tamaño y la posición del logo dentro de su cabecera.
  useEffect(() => {
    if (!destino) return;
    const { logo, cabecera } = destino;
    cabecera.classList.add("navidad-con-luces");
    const medir = () =>
      setCaja({ left: logo.offsetLeft, top: logo.offsetTop, width: logo.offsetWidth, height: logo.offsetHeight });
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(logo);
    ro.observe(cabecera);
    return () => {
      ro.disconnect();
      cabecera.classList.remove("navidad-con-luces");
    };
  }, [destino]);

  // En móvil el logo es más pequeño: las bombillas encogen menos que él para que se vean.
  const escala = caja ? escalaBombillas(caja.width) : 1;

  // Reparte las bombillas por el cable sin que se toquen entre sí ni con la
  // estrella ni con el emblema. Bajo la estrella van más juntas (pero sin
  // pisarse), para que la punta del árbol brille más.
  useLayoutEffect(() => {
    const cable = cableRef.current;
    if (!cable || !caja || escalaHecha.current === escala) return;
    escalaHecha.current = escala;
    const largo = cable.getTotalLength();
    const lista: Bombilla[] = [];
    // Centro del cristal de una bombilla colgada en (x, y), en píxeles del logo.
    const centro = (x: number, y: number) => ({ x, y: y + 8.5 * escala });
    const colocadas: { x: number; y: number }[] = [];
    for (let l = 0; l <= largo; l += 1.5) {
      const p = cable.getPointAtLength(l);
      const c = centro(p.x, p.y);
      const deLaPunta = Math.hypot(c.x - PUNTA.x, c.y - PUNTA.y);
      // La estrella mide ~15 de radio y el cristal ~6: que no se toquen.
      if (deLaPunta < 22 * escala) continue;
      // Ninguna bombilla encima del emblema.
      if (Math.hypot(c.x - CX, c.y - CY) < R_EMBLEMA + 7 * escala) continue;
      // Separación mínima: 12 (justo sin tocarse) bajo la estrella, 17 en el resto.
      const separacion = (deLaPunta < 75 ? 12 : 17) * escala;
      if (colocadas.some((o) => Math.hypot(o.x - c.x, o.y - c.y) < separacion)) continue;
      colocadas.push(c);
      const i = lista.length;
      lista.push({
        x: p.x,
        y: p.y,
        color: COLORES[i % COLORES.length],
        giro: ((i * 37) % 13) - 6, // entre -6° y 6°, sin azar: igual en cada carga
        retraso: (i * 0.53) % 2.4,
      });
    }
    setBombillas(lista);
  }, [caja, escala]);

  if (!destino || !caja) return null;


  return createPortal(
    <svg
      className="navidad-luces"
      style={{ left: caja.left, top: caja.top, width: caja.width, height: caja.height }}
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="navidad-luz-halo" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <radialGradient id="navidad-estrella-oro" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.5" stopColor="#e9bf55" />
          <stop offset="1" stopColor="#b88a2e" />
        </radialGradient>
      </defs>
      <path ref={cableRef} d={CABLE} fill="none" stroke="#1d3b29" strokeWidth={1.7 * escala} strokeLinecap="round" strokeLinejoin="round" />
      {bombillas.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.giro}) scale(${escala})`}>
          <g className="navidad-luz" style={{ animationDelay: `${b.retraso}s` }}>
            <circle cy="8.5" r="7" fill={b.color} opacity="0.55" filter="url(#navidad-luz-halo)" />
            <path d="M0 3.2 C3.4 3.2 4.2 7 4 9.4 C3.8 12 2 13.6 0 13.6 C-2 13.6 -3.8 12 -4 9.4 C-4.2 7 -3.4 3.2 0 3.2 Z" fill={b.color} />
            <ellipse cx="-1.4" cy="7.4" rx="1" ry="1.9" fill="#fff" opacity="0.7" />
          </g>
          <rect x="-2.1" y="-0.4" width="4.2" height="4.2" rx="0.9" fill="#2b4a36" />
        </g>
      ))}
      <g transform={`translate(${PUNTA.x} ${PUNTA.y}) scale(${escala})`}>
        <circle r="17" fill="#ffd76a" opacity="0.5" filter="url(#navidad-luz-halo)" className="navidad-estrella-brillo" />
        <path d={ESTRELLA} fill="url(#navidad-estrella-oro)" stroke="#a8853a" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M-2.4 -7 L0 -12.2 L1.2 -9" fill="none" stroke="#fff6d8" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>,
    destino.cabecera,
  );
};

export default LucesLogo;
