import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Guirnalda de luces colgada del logo del hero: sale del extremo izquierdo de
 * «Casa Tomás», sube hasta el emblema, lo rodea por abajo como un collar y
 * baja hasta el otro extremo. Las bombillas parpadean despacio (quietas con
 * «reducir movimiento»).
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
const CY = 87;
const R_COLLAR = 80;

const COLORES = ["#ff3b4e", "#ffc93c", "#3ddc6a", "#4cb2ff", "#ff8bd0", "#fff2c4"];

/** El cable entero, de izquierda a derecha, como un `d` de SVG. */
const trazarCable = (): string => {
  const izq = { x: 18, y: 168 };
  const der = { x: ANCHO - 18, y: 168 };
  const a = { x: CX - R_COLLAR, y: CY };
  const b = { x: CX + R_COLLAR, y: CY };
  // Tramos laterales: cuelgan con una comba hacia abajo.
  let d = `M${izq.x} ${izq.y} Q${(izq.x + a.x) / 2 - 10} ${(izq.y + a.y) / 2 + 80} ${a.x} ${a.y}`;
  // Collar: media circunferencia por debajo del emblema, apenas más caída en el centro.
  for (let i = 1; i <= 24; i++) {
    const t = Math.PI - (i / 24) * Math.PI;
    const x = CX + R_COLLAR * Math.cos(t);
    const y = CY + R_COLLAR * Math.sin(t) + 4 * Math.sin(t);
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` Q${(der.x + b.x) / 2 + 10} ${(der.y + b.y) / 2 + 80} ${der.x} ${der.y}`;
  return d;
};

const CABLE = trazarCable();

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
    const n = 23;
    const lista: Bombilla[] = [];
    for (let i = 0; i < n; i++) {
      const p = cable.getPointAtLength(((i + 0.5) / n) * largo);
      lista.push({
        x: p.x,
        y: p.y,
        color: COLORES[i % COLORES.length],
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
      </defs>
      <path ref={cableRef} d={CABLE} fill="none" stroke="#1d3b29" strokeWidth={1.7 * escala} strokeLinecap="round" />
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
    </svg>,
    destino.cabecera,
  );
};

export default LucesLogo;
