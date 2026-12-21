import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import { useTranslations } from "@/i18n/LanguageProvider";
import { CAIDA_BOLA, fondoClaro, huecoQueFalta } from "@/lib/navidad";
import { SVG_BOLA_DORADA, SVG_BOLA_PIZARRA } from "./adornos";
import GalletaJengibre from "./GalletaJengibre";
import LucesLogo from "./LucesLogo";
import "./navidad.css";

const CLAVE_NIEVE = "casa-tomas:nieve";

const TEXTOS = {
  es: { parar: "Parar la nieve", activar: "Hacer que nieve", saludo: "¡Felices fiestas!" },
  en: { parar: "Stop the snow", activar: "Let it snow", saludo: "Happy holidays!" },
  fr: { parar: "Arrêter la neige", activar: "Faire neiger", saludo: "Joyeuses fêtes !" },
} as const;

/** `true` si el visitante pidió al sistema reducir las animaciones. */
const useMovimientoReducido = (): boolean => {
  const [reducido, setReducido] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const alCambiar = () => setReducido(mq.matches);
    mq.addEventListener?.("change", alCambiar);
    return () => mq.removeEventListener?.("change", alCambiar);
  }, []);
  return reducido;
};

const leerNieve = (): boolean => {
  try {
    return localStorage.getItem(CLAVE_NIEVE) !== "0";
  } catch {
    return true;
  }
};

/**
 * Cuelga una bola de Navidad de los botones grandes visibles
 * (`data-boton`, ver `ui/button.tsx`). Solo pone un atributo `data-adorno`;
 * el dibujo lo pone `navidad.css` con un `::after`, así que el botón no
 * cambia de tamaño, de texto ni de comportamiento. Se salta los botones
 * pequeños (iconos), los de diálogos y los que ya usan su `::after`, y los
 * `fixed`/`absolute` (el adorno necesita `position: relative`).
 */
/** Como mucho estos adornos por página: que sean un detalle, no una plaga. */
const MAX_ADORNOS = 8;

/**
 * La caja más cercana que recorta lo que se sale (`overflow` distinto de
 * `visible`), sin contar `html` ni `body` (esos solo recortan en horizontal).
 */
const cajaQueRecorta = (el: HTMLElement): HTMLElement | null => {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
    const e = getComputedStyle(p);
    if (e.overflowY !== "visible" || e.overflowX !== "visible") return p;
  }
  return null;
};

/**
 * La tarjeta y las que van a su lado en la misma fila de la rejilla. Cada
 * tarjeta puede ir dentro de un envoltorio de un solo hijo (p. ej. el de la
 * animación de entrada), así que se sube hasta el hijo directo de la rejilla y
 * en cada hermano se baja el mismo número de niveles.
 */
const tarjetasDeLaFila = (tarjeta: HTMLElement): HTMLElement[] => {
  let celda = tarjeta;
  let niveles = 0;
  while (celda.parentElement && celda.parentElement.childElementCount === 1 && celda.parentElement !== document.body) {
    celda = celda.parentElement;
    niveles++;
  }
  const rejilla = celda.parentElement;
  if (!rejilla) return [tarjeta];
  const arriba = celda.getBoundingClientRect().top;
  const fila: HTMLElement[] = [];
  for (const hermano of Array.from(rejilla.children)) {
    if (Math.abs(hermano.getBoundingClientRect().top - arriba) >= 1) continue;
    let t: Element | null = hermano;
    for (let i = 0; i < niveles && t; i++) t = t.firstElementChild;
    if (t instanceof HTMLElement) fila.push(t);
  }
  return fila.includes(tarjeta) ? fila : [tarjeta];
};

/**
 * Para que la bola no salga cortada (p. ej. el botón «Ver menú de hoy» al pie
 * de su tarjeta en móvil): si la tarjeta recorta y no hay sitio debajo del
 * botón, le añade ese poco de relleno abajo mientras dure la Navidad. Si falta
 * demasiado, devuelve `false` y ese botón se queda sin bola.
 */
const hacerSitioBola = (el: HTMLElement, caja: DOMRect): boolean => {
  const recorta = cajaQueRecorta(el);
  if (!recorta) return true;
  const borde = parseFloat(getComputedStyle(recorta).borderBottomWidth) || 0;
  const falta = huecoQueFalta(recorta.getBoundingClientRect().bottom - borde - caja.bottom);
  if (falta === null) return false;
  if (falta > 0) {
    // Las tarjetas de la misma fila crecen lo mismo, para que sus botones sigan
    // acabando a la misma altura (si solo crece una, su botón se desalinea).
    for (const t of tarjetasDeLaFila(recorta)) {
      if (t.dataset.navidadHueco === undefined) t.dataset.navidadHueco = t.style.paddingBottom;
      const actual = parseFloat(getComputedStyle(t).paddingBottom) || 0;
      t.style.paddingBottom = `${actual + falta}px`;
    }
  }
  return true;
};

/**
 * ¿Va el botón en una barra fija (p. ej. «Llamar · Reservar mesa» al pie de la
 * pantalla en móvil) y la bola se saldría por abajo? Entonces, sin bola.
 */
const bolaFueraDePantalla = (el: HTMLElement, caja: DOMRect): boolean => {
  if (caja.bottom + CAIDA_BOLA <= window.innerHeight) return false;
  for (let p: HTMLElement | null = el; p && p !== document.body; p = p.parentElement) {
    const pos = getComputedStyle(p).position;
    if (pos === "fixed" || pos === "sticky") return true;
  }
  return false;
};

/**
 * Botones que no son «de acción» sino de elegir algo: pestañas y filtros
 * (`aria-pressed`, `role="tab"`…), desplegables y selectores de fecha, y las filas de tres o más botones iguales (p. ej. los
 * importes sugeridos del cheque regalo). Ahí la bola estorba: van sin ella.
 * Tampoco la llevan los botones desactivados.
 */
const esSelector = (el: HTMLElement): boolean => {
  if (el.matches(":disabled, [aria-disabled='true']")) return true;
  if (el.matches("[aria-pressed], [aria-selected], [aria-checked], [role='combobox'], [role='tab'], [role='radio'], [role='switch']")) return true;
  // Desplegables (menús, listas) y, dentro de un formulario, cualquier botón que
  // abra algo: es un campo (el de la fecha de la reserva). Fuera de un
  // formulario, un botón que abre un diálogo («Ver cartel») sí es de acción.
  const abre = el.getAttribute("aria-haspopup");
  if (abre && (abre !== "dialog" || el.closest("form"))) return true;
  if (el.closest("[role='tablist'], [role='radiogroup'], [role='toolbar'], [role='group'], [role='listbox']")) return true;
  const hermanos = el.parentElement ? Array.from(el.parentElement.children).filter((h) => h.matches("[data-boton]")) : [];
  return hermanos.length >= 3;
};

/**
 * ¿Va el botón dentro de una barra que se desliza de lado (p. ej. los tipos
 * de vino en móvil)? La bola quedaría recortada, y hacerle sitio deja la barra
 * el doble de alta: sin bola.
 */
const enBarraDeslizante = (el: HTMLElement): boolean => {
  const recorta = cajaQueRecorta(el);
  if (!recorta) return false;
  const e = getComputedStyle(recorta);
  return e.overflowX === "auto" || e.overflowX === "scroll";
};

/** ¿Hay algo que se vea (texto, imagen, campo, botón, una raya) de `nodo` dentro de `zona`? */
const pintaEnZona = (nodo: Element, zona: DOMRect): boolean => {
  const toca = (r: DOMRect | DOMRectReadOnly) =>
    r.width > 0 && r.height > 0 && r.left < zona.right && r.right > zona.left && r.top < zona.bottom && r.bottom > zona.top;
  if (!toca(nodo.getBoundingClientRect())) return false;
  if (nodo.matches("img, picture, svg, video, canvas, iframe, input, select, textarea, button, a, hr, [role='separator'], [data-boton]")) return true;
  // Una raya (el borde de arriba o de abajo de una caja) que cruza la bola.
  const caja = nodo.getBoundingClientRect();
  const estilo = getComputedStyle(nodo);
  const raya = (ancho: string, y: number) => parseFloat(ancho) > 0 && y > zona.top && y < zona.bottom;
  if (raya(estilo.borderTopWidth, caja.top) || raya(estilo.borderBottomWidth, caja.bottom)) return true;
  const rango = document.createRange();
  for (const hijo of Array.from(nodo.childNodes)) {
    if (hijo instanceof Element) {
      if (pintaEnZona(hijo, zona)) return true;
    } else if (hijo.nodeType === Node.TEXT_NODE && hijo.textContent?.trim()) {
      rango.selectNodeContents(hijo);
      if (Array.from(rango.getClientRects()).some(toca)) return true;
    }
  }
  return false;
};

/**
 * ¿Taparía la bola algo de lo que viene debajo del botón (un texto, un campo,
 * otro botón, una raya de separación)? Mira lo que hay después del botón en la página, subiendo unos
 * cuantos niveles; si la bola cae encima de algo, ese botón va sin bola.
 */
const bolaTapaAlgo = (el: HTMLElement, caja: DOMRect): boolean => {
  // Donde cuelga la bola (ver `navidad.css`), con un par de px de margen.
  const zona = new DOMRect(caja.right - 28 - 26 - 3, caja.bottom + 1, 26 + 6, CAIDA_BOLA);
  let nodo: Element = el;
  for (let nivel = 0; nivel < 8 && nodo.parentElement && nodo !== document.body; nivel++) {
    for (let h = nodo.nextElementSibling; h; h = h.nextElementSibling) {
      const pos = getComputedStyle(h).position;
      if (pos === "fixed" || pos === "sticky") continue;
      if (pintaEnZona(h, zona)) return true;
    }
    nodo = nodo.parentElement;
  }
  return false;
};

const quitarHuecos = () => {
  document.querySelectorAll<HTMLElement>("[data-navidad-hueco]").forEach((el) => {
    el.style.paddingBottom = el.dataset.navidadHueco ?? "";
    delete el.dataset.navidadHueco;
  });
};

const repartirAdornos = () => {
  const candidatos = Array.from(document.querySelectorAll<HTMLElement>("[data-boton]"));
  let indice = 0;
  for (const el of candidatos) {
    if (indice >= MAX_ADORNOS) break;
    if (el.dataset.adorno) {
      indice++;
      continue;
    }
    const caja = el.getBoundingClientRect();
    if (caja.width < 110 || caja.height < 38) continue;
    if (el.closest("[role='dialog'], [role='alertdialog'], [data-radix-popper-content-wrapper]")) continue;
    const estilo = getComputedStyle(el);
    if (estilo.position !== "static" && estilo.position !== "relative") continue;
    if (getComputedStyle(el, "::after").content !== "none") continue;
    if (esSelector(el) || enBarraDeslizante(el)) continue;
    // La bola cuelga ~36 px por debajo: si justo debajo hay otro botón (los
    // del hero apilados en móvil), se la queda ese y este va sin bola.
    const xBola = caja.right - 40;
    const tapa = candidatos.some((otro) => {
      if (otro === el) return false;
      const o = otro.getBoundingClientRect();
      return o.top >= caja.bottom - 1 && o.top < caja.bottom + 38 && o.left < xBola + 14 && o.right > xBola - 14;
    });
    if (tapa) continue;
    if (bolaFueraDePantalla(el, caja)) continue;
    if (bolaTapaAlgo(el, caja)) continue;
    if (!hacerSitioBola(el, caja)) continue;
    el.dataset.adorno = fondoClaro(estilo.backgroundColor) ? "dorada" : "pizarra";
    indice++;
  }
};

const quitarAdornos = () => {
  document.querySelectorAll<HTMLElement>("[data-adorno]").forEach((el) => delete el.dataset.adorno);
};

type Copo = {
  x: number;
  y: number;
  /** Radio del halo en px: los grandes están «más cerca» y caen más rápido. */
  r: number;
  v: number;
  fase: number;
  vaiven: number;
  brillo: number;
  alfa: number;
};

/**
 * Copo «de cuento»: una bola blanca difusa con halo, pintada una sola vez en
 * un canvas pequeño y luego copiada con `drawImage` (mucho más barato que
 * dibujar degradados en cada fotograma). Un borde azulado muy tenue hace que
 * se vea también sobre el fondo crema de la web.
 */
const crearSprite = (): HTMLCanvasElement => {
  const t = 64;
  const c = document.createElement("canvas");
  c.width = c.height = t;
  const g = c.getContext("2d");
  if (!g) return c;
  const d = g.createRadialGradient(t / 2, t / 2, 0, t / 2, t / 2, t / 2);
  d.addColorStop(0, "rgba(255,255,255,1)");
  d.addColorStop(0.32, "rgba(255,255,255,0.95)");
  d.addColorStop(0.48, "rgba(232,240,251,0.75)");
  d.addColorStop(0.62, "rgba(160,188,222,0.34)");
  d.addColorStop(0.82, "rgba(160,188,222,0.1)");
  d.addColorStop(1, "rgba(160,188,222,0)");
  g.fillStyle = d;
  g.fillRect(0, 0, t, t);
  return c;
};

/**
 * Nieve suave en un `<canvas>` a pantalla completa que no recibe clics:
 * pocos copos, lentos, difuminados y a distintas profundidades, con un
 * vaivén tranquilo y un leve parpadeo, como en las películas de dibujos.
 */
const Nieve = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sprite = crearSprite();
    let ancho = 0;
    let alto = 0;
    let copos: Copo[] = [];
    let raf = 0;
    let ultimo = performance.now();

    const nuevoCopo = (yAleatoria: boolean): Copo => {
      // Profundidad 0 (lejos) … 1 (cerca): más grande, más rápido, más visible.
      const p = Math.random() ** 1.6;
      const r = 4 + p * 8;
      return {
        x: Math.random() * ancho,
        y: yAleatoria ? Math.random() * alto : -r * 2,
        r,
        v: 10 + p * 22, // px por segundo: muy lento
        fase: Math.random() * Math.PI * 2,
        vaiven: 8 + Math.random() * 16,
        brillo: Math.random() * Math.PI * 2,
        alfa: 0.6 + p * 0.4,
      };
    };

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.round(ancho * dpr);
      canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Pocos copos: unos 12 en móvil, hasta 30 en pantallas grandes.
      const objetivo = Math.max(12, Math.min(30, Math.round(ancho / 50)));
      while (copos.length < objetivo) copos.push(nuevoCopo(true));
      copos = copos.slice(0, objetivo);
    };

    const dibujar = (ahora: number) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.05);
      ultimo = ahora;
      ctx.clearRect(0, 0, ancho, alto);
      for (const c of copos) {
        c.y += c.v * dt;
        c.fase += dt * 0.6;
        c.brillo += dt * 1.3;
        c.x += Math.cos(c.fase) * c.vaiven * dt;
        if (c.y > alto + c.r * 2) Object.assign(c, nuevoCopo(false));
        if (c.x < -20) c.x = ancho + 10;
        else if (c.x > ancho + 20) c.x = -10;
        ctx.globalAlpha = c.alfa * (0.82 + 0.18 * Math.sin(c.brillo));
        const lado = c.r * 2;
        ctx.drawImage(sprite, c.x - c.r, c.y - c.r, lado, lado);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(dibujar);
    };

    const arrancar = () => {
      cancelAnimationFrame(raf);
      ultimo = performance.now();
      raf = requestAnimationFrame(dibujar);
    };
    // Pestaña en segundo plano: ni un fotograma (batería y CPU).
    const alCambiarVisibilidad = () => (document.hidden ? cancelAnimationFrame(raf) : arrancar());

    ajustar();
    arrancar();
    window.addEventListener("resize", ajustar);
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", ajustar);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, []);

  return <canvas ref={ref} className="navidad-nieve" aria-hidden="true" />;
};

/**
 * Modo Navidad (se carga perezoso desde `PuertaNavidad`, solo en temporada):
 *
 * - Nieve suave y escasa por encima del contenido, sin bloquear clics, con un botón
 *   pequeño abajo a la izquierda para pararla (se recuerda).
 * - Una bola de Navidad (dorada o de pizarra, los colores de la web) colgando
 *   de los botones grandes (como mucho `MAX_ADORNOS` por página).
 * - Una guirnalda de luces colgada del logo del hero (`LucesLogo`).
 * - Una galleta de jengibre que se asoma desde abajo de vez en cuando.
 *
 * Con «reducir movimiento» del sistema no hay nieve ni galleta: solo los
 * adornos y las luces, quietos. Todo es decorativo (`aria-hidden`) y no toca el HTML del
 * SSG, así que no afecta al SEO.
 */
const ModoNavidad = () => {
  const { language } = useTranslations();
  const textos = TEXTOS[language] ?? TEXTOS.es;
  const reducido = useMovimientoReducido();
  const [nieve, setNieve] = useState(leerNieve);

  // Adornos de los botones: al entrar, y otra vez cuando cambia la página.
  useEffect(() => {
    const raiz = document.documentElement;
    raiz.classList.add("navidad");
    raiz.style.setProperty("--bola-dorada", SVG_BOLA_DORADA);
    raiz.style.setProperty("--bola-pizarra", SVG_BOLA_PIZARRA);
    repartirAdornos();
    let espera = 0;
    const programar = () => {
      window.clearTimeout(espera);
      espera = window.setTimeout(repartirAdornos, 400);
    };
    const observador = new MutationObserver(programar);
    observador.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", programar);
    return () => {
      window.clearTimeout(espera);
      observador.disconnect();
      window.removeEventListener("resize", programar);
      raiz.classList.remove("navidad");
      quitarAdornos();
      quitarHuecos();
    };
  }, []);

  const alternarNieve = () => {
    setNieve((antes) => {
      try {
        localStorage.setItem(CLAVE_NIEVE, antes ? "0" : "1");
      } catch {
        // Sin localStorage: vale hasta recargar.
      }
      return !antes;
    });
  };

  // Con la nieve parada, las luces del logo dejan de parpadear (navidad.css).
  useEffect(() => {
    const raiz = document.documentElement;
    if (nieve) raiz.removeAttribute("data-navidad-quieta");
    else raiz.setAttribute("data-navidad-quieta", "");
    return () => raiz.removeAttribute("data-navidad-quieta");
  }, [nieve]);

  // «Reducir movimiento»: solo lo quieto (adornos y luces sin parpadeo).
  if (reducido) return <LucesLogo />;

  return (
    <>
      <LucesLogo />
      {nieve && <Nieve />}
      {nieve && <GalletaJengibre saludo={textos.saludo} />}
      <button
        type="button"
        onClick={alternarNieve}
        aria-pressed={nieve}
        aria-label={nieve ? textos.parar : textos.activar}
        title={nieve ? textos.parar : textos.activar}
        className="navidad-interruptor"
        data-apagado={nieve ? undefined : ""}
      >
        <Snowflake aria-hidden="true" />
      </button>
    </>
  );
};

export default ModoNavidad;
