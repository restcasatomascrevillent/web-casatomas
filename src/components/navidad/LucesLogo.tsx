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

type Punto = { x: number; y: number };

// Coordenadas en «píxeles del logo» (el SVG del logo mide 448 × 308 en
// escritorio y escala igual en móvil). Emblema: centro y radio medidos sobre
// la imagen.
const ANCHO = 448;
const ALTO = 308;
const CX = 224;
const CY = 88;
const R_EMBLEMA = 74;

/** Lucecitas cálidas, blanco cálido y dorado: navideño y a juego con la web. */
/** Cada cuántas unidades del cable se prueba a poner una luz (ver abajo). */
const PASO_MUESTREO = 4;

const COLORES = ["#ffe39a", "#ffc24d"];

/** Punta del árbol (donde va la estrella), un poco por encima del emblema. */
const PUNTA = { x: CX, y: -20 };
/** Altura de la última punta de rama: el árbol crece desde aquí hacia arriba. */
const PIE = 162;
/**
 * Lo más que se agranda el árbol en pantallas estrechas (ver `tamanoArbol`).
 * En 1: en móvil escala igual que el logo, con la misma forma que en escritorio.
 */
const TAMANO_MAXIMO = 1;

/** Escala un punto del árbol desde el centro de su pie. */
const agrandar = (p: Punto, f: number): Punto => ({ x: CX + (p.x - CX) * f, y: PIE + (p.y - PIE) * f });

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

/**
 * Un costado como curvas de SVG: cada rama baja combada, como una rama de
 * abeto que cae, y remata con la punta un poco hacia arriba; el entrante
 * vuelve hacia el tronco con una curva corta.
 */
const trazarCostado = (punta: Punto, puntos: Punto[]): string => {
  let d = `M${punta.x.toFixed(1)} ${punta.y.toFixed(1)}`;
  let desde: Punto = punta;
  puntos.forEach((hasta, i) => {
    if (i % 2 === 0) {
      // La primera rama, la de la estrella, se abomba un poco hacia fuera:
      // deja aire sobre el emblema para colgar más luces bajo la estrella.
      const comba = i === 0 ? -9 : 10;
      const c1 = { x: desde.x + 0.35 * (hasta.x - desde.x), y: desde.y + 0.35 * (hasta.y - desde.y) + comba };
      const c2 = { x: hasta.x + 0.22 * (desde.x - hasta.x), y: hasta.y + (i === 0 ? 2 : 11) };
      d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${hasta.x.toFixed(1)} ${hasta.y.toFixed(1)}`;
    } else {
      d += ` Q${((desde.x + hasta.x) / 2).toFixed(1)} ${(Math.max(desde.y, hasta.y) + 6).toFixed(1)} ${hasta.x.toFixed(1)} ${hasta.y.toFixed(1)}`;
    }
    desde = hasta;
  });
  return d;
};

/**
 * El cable: los dos costados bajan desde la estrella; abajo queda abierto.
 * `f` agranda el árbol alrededor del emblema (1 = tamaño de escritorio).
 */
const trazarCable = (f: number): string => {
  const punta = agrandar(PUNTA, f);
  const izq = COSTADO_IZQ.map((p) => agrandar(p, f));
  const der = izq.map((p) => ({ x: ANCHO - p.x, y: p.y }));
  return `${trazarCostado(punta, izq)} ${trazarCostado(punta, der)}`;
};

/**
 * Cuánto agrandar el árbol: en móvil el logo es pequeño y sobra sitio a los
 * lados y por encima, así que el árbol crece (hasta `TAMANO_MAXIMO`) sin
 * salirse de la pantalla ni meterse bajo la cabecera. En escritorio, 1.
 */
const tamanoArbol = (logo: HTMLImageElement, escala: number): number => {
  const k = logo.offsetWidth / ANCHO; // píxeles de pantalla por píxel del logo
  if (!k) return 1;
  const r = logo.getBoundingClientRect();
  const cabecera = document.querySelector("header");
  const finCabecera = cabecera
    ? cabecera.getBoundingClientRect().bottom + (getComputedStyle(cabecera).position === "fixed" ? 0 : window.scrollY)
    : 0;
  const aireArriba = (r.top + window.scrollY - finCabecera - 6) / k;
  const aireLados = (Math.min(r.left, window.innerWidth - r.right) - 8) / k;
  // Ancho del árbol a tamaño 1: de 12 a 436; la estrella sobresale ~17 · escala.
  const porLados = (ANCHO / 2 + aireLados) / (CX - 12);
  const porArriba = (PIE + aireArriba - 17 * escala) / (PIE - PUNTA.y);
  return Math.max(1, Math.min(TAMANO_MAXIMO, porLados, porArriba));
};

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

type Bombilla = { x: number; y: number; color: string; retraso: number };

type Caja = { left: number; top: number; width: number; height: number; tamano: number };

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
      setCaja({
        left: logo.offsetLeft,
        top: logo.offsetTop,
        width: logo.offsetWidth,
        height: logo.offsetHeight,
        tamano: tamanoArbol(logo, escalaBombillas(logo.offsetWidth)),
      });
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
  const tamano = caja?.tamano ?? 1;
  const punta = agrandar(PUNTA, tamano);

  // Reparte las lucecitas por el cable con espaciado uniforme (un poco más
  // juntas bajo la estrella), sin tocarse entre sí, ni la estrella ni el emblema.
  useLayoutEffect(() => {
    const cable = cableRef.current;
    if (!cable || !caja || escalaHecha.current === escala * 100 + tamano) return;
    escalaHecha.current = escala * 100 + tamano;
    const largo = cable.getTotalLength();
    const lista: Bombilla[] = [];
    const poner = (p: Punto) => {
      const i = lista.length;
      lista.push({
        x: p.x,
        y: p.y,
        color: COLORES[i % COLORES.length],
        retraso: (i * 0.77) % 3.2, // desfasadas, sin azar: igual en cada carga
      });
    };
    // Primero, una luz en la punta de cada rama (siempre, a los dos lados).
    COSTADO_IZQ.filter((_, i) => i % 2 === 0).forEach((p) => {
      const q = agrandar(p, tamano);
      poner(q);
      poner({ x: ANCHO - q.x, y: q.y });
    });
    // Luego, el resto repartido por el cable sin pisar a ninguna. Solo se
    // recorre el costado izquierdo (la primera mitad del cable) y cada luz se
    // copia en espejo a la derecha: el árbol queda simétrico y se hacen la
    // mitad de cálculos.
    // `getPointAtLength` es lento (recorre la curva desde el principio en cada
    // llamada): una muestra por unidad en todo el cable eran ~1.300 llamadas y
    // ~1,5 s de hilo bloqueado en un móvil medio antes de pintar las luces.
    // Cada `PASO_MUESTREO` unidades y solo en una mitad son ~160 llamadas.
    for (let l = 0; l <= largo / 2; l += PASO_MUESTREO) {
      const p = cable.getPointAtLength(l);
      const deLaPunta = Math.hypot(p.x - punta.x, p.y - punta.y);
      if (deLaPunta < 24 * escala) continue;
      if (Math.hypot(p.x - CX, p.y - CY) < R_EMBLEMA + 8 * escala) continue;
      const separacion = (deLaPunta < 70 ? 24 : 34) * escala;
      if (lista.some((o) => Math.hypot(o.x - p.x, o.y - p.y) < separacion)) continue;
      poner(p);
      poner({ x: ANCHO - p.x, y: p.y });
    }
    setBombillas(lista);
  }, [caja, escala, tamano, punta.x, punta.y]);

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
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <radialGradient id="navidad-estrella-oro" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.5" stopColor="#e9bf55" />
          <stop offset="1" stopColor="#b88a2e" />
        </radialGradient>
      </defs>
      <path ref={cableRef} d={trazarCable(tamano)} fill="none" stroke="#a8853a" strokeOpacity="0.9" strokeWidth={0.9 * escala} strokeLinecap="round" strokeLinejoin="round" />
      {bombillas.map((b, i) => (
        <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) scale(${escala})`}>
          <g className="navidad-luz" style={{ animationDelay: `${b.retraso}s` }}>
            <circle r="7" fill="#ffb93a" opacity="0.75" filter="url(#navidad-luz-halo)" />
            <circle r="2.9" fill={b.color} stroke="#c9952e" strokeWidth="0.5" />
            <circle r="1.1" fill="#fff" opacity="0.9" />
          </g>
        </g>
      ))}
      <g transform={`translate(${punta.x} ${punta.y}) scale(${escala})`}>
        <circle r="17" fill="#ffd76a" opacity="0.5" filter="url(#navidad-luz-halo)" className="navidad-estrella-brillo" />
        <path d={ESTRELLA} fill="url(#navidad-estrella-oro)" stroke="#a8853a" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M-2.4 -7 L0 -12.2 L1.2 -9" fill="none" stroke="#fff6d8" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>,
    destino.cabecera,
  );
};

export default LucesLogo;
