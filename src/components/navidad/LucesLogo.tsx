import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Árbol de Navidad de luces alrededor del emblema del logo del hero: el cable
 * dibuja un abeto (dos costados y la base, que pasa entre el emblema y
 * «Casa Tomás») con una estrella dorada en la punta. El logo queda debajo,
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
 * Costado izquierdo del abeto, de la punta a la base, en tres pisos de ramas
 * (punta de rama → entrante → punta de rama…). El derecho es su reflejo. Los
 * entrantes quedan fuera del emblema redondo para no taparlo.
 */
const COSTADO_IZQ = [
  { x: 100, y: 66 },
  { x: 132, y: 62 },
  { x: 52, y: 126 },
  { x: 104, y: 121 },
  { x: 12, y: 165 },
];
const BASE_Y = 165;

/** El cable entero: un abeto cerrado que empieza y acaba en la punta. */
const trazarCable = (): string => {
  const der = COSTADO_IZQ.map((p) => ({ x: ANCHO - p.x, y: p.y })).reverse();
  let d = `M${PUNTA.x} ${PUNTA.y}`;
  for (const p of COSTADO_IZQ) d += ` L${p.x} ${p.y}`;
  // Base: cuelga apenas en el centro, entre el emblema y las letras.
  d += ` Q${CX} ${BASE_Y + 2} ${der[0].x} ${der[0].y}`;
  for (const p of der.slice(1)) d += ` L${p.x} ${p.y}`;
  d += ` L${PUNTA.x} ${PUNTA.y}`;
  return d;
};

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

type Bombilla = { x: number; y: number; color: string; giro: number; retraso: number };

type Caja = { left: number; top: number; width: number; height: number };

const LucesLogo = () => {
  const [destino, setDestino] = useState<{ cabecera: HTMLElement; logo: HTMLImageElement } | null>(null);
  const [caja, setCaja] = useState<Caja | null>(null);
  const [bombillas, setBombillas] = useState<Bombilla[]>([]);
  const cableRef = useRef<SVGPathElement>(null);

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

  // Reparte las bombillas a lo largo del cable, a la misma distancia entre sí.
  useLayoutEffect(() => {
    const cable = cableRef.current;
    if (!cable || !caja || bombillas.length) return;
    const largo = cable.getTotalLength();
    const n = 44;
    const lista: Bombilla[] = [];
    for (let i = 0; i < n; i++) {
      const p = cable.getPointAtLength(((i + 0.5) / n) * largo);
      // Junto a la punta manda la estrella, y ninguna bombilla tapa el emblema.
      if (Math.hypot(p.x - PUNTA.x, p.y - PUNTA.y) < 30) continue;
      if (Math.hypot(p.x - CX, p.y + 12 - CY) < R_EMBLEMA + 6) continue;
      lista.push({
        x: p.x,
        y: p.y,
        color: COLORES[lista.length % COLORES.length],
        giro: ((i * 37) % 21) - 10, // entre -10° y 10°, sin azar: igual en cada carga
        retraso: (i * 0.53) % 2.4,
      });
    }
    setBombillas(lista);
  }, [caja, bombillas.length]);

  if (!destino || !caja) return null;

  // En móvil el logo es más pequeño: las bombillas encogen menos que él para que se vean.
  const escala = 1.1 * Math.min(1.5, Math.pow(ANCHO / Math.max(caja.width, 1), 0.4));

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
