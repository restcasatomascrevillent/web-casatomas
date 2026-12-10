import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import { useTranslations } from "@/i18n/LanguageProvider";
import { adornoPara } from "@/lib/navidad";
import { SVG_ARBOL, SVG_GORRO, SVG_MUERDAGO } from "./adornos";
import GalletaJengibre from "./GalletaJengibre";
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
 * Reparte gorros, muérdago y arbolitos entre los botones grandes visibles
 * (`data-boton`, ver `ui/button.tsx`). Solo pone un atributo `data-adorno`;
 * el dibujo lo pone `navidad.css` con un `::after`, así que el botón no
 * cambia de tamaño, de texto ni de comportamiento. Se salta los botones
 * pequeños (iconos), los de diálogos y los que ya usan su `::after`, y los
 * `fixed`/`absolute` (el adorno necesita `position: relative`).
 */
const repartirAdornos = () => {
  const candidatos = Array.from(document.querySelectorAll<HTMLElement>("[data-boton]"));
  let indice = 0;
  for (const el of candidatos) {
    if (el.dataset.adorno) {
      indice++;
      continue;
    }
    const caja = el.getBoundingClientRect();
    if (caja.width < 96 || caja.height < 34) continue;
    if (el.closest("[role='dialog'], [role='alertdialog'], [data-radix-popper-content-wrapper]")) continue;
    const estilo = getComputedStyle(el);
    if (estilo.position !== "static" && estilo.position !== "relative") continue;
    if (getComputedStyle(el, "::after").content !== "none") continue;
    el.dataset.adorno = adornoPara(indice++);
  }
};

const quitarAdornos = () => {
  document.querySelectorAll<HTMLElement>("[data-adorno]").forEach((el) => delete el.dataset.adorno);
};

type Copo = { x: number; y: number; r: number; v: number; fase: number; giro: number; cristal: boolean };

/** Nieve en un `<canvas>` a pantalla completa que no recibe clics. */
const Nieve = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let ancho = 0;
    let alto = 0;
    let copos: Copo[] = [];
    let raf = 0;
    let ultimo = performance.now();

    const nuevoCopo = (yAleatoria: boolean): Copo => {
      const cristal = Math.random() < 0.18;
      return {
        x: Math.random() * ancho,
        y: yAleatoria ? Math.random() * alto : -10,
        r: cristal ? 3.5 + Math.random() * 2.5 : 1.2 + Math.random() * 2.2,
        v: 18 + Math.random() * 38, // px por segundo
        fase: Math.random() * Math.PI * 2,
        giro: Math.random() * Math.PI,
        cristal,
      };
    };

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.round(ancho * dpr);
      canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const objetivo = Math.max(22, Math.min(65, Math.round(ancho / 24)));
      while (copos.length < objetivo) copos.push(nuevoCopo(true));
      copos = copos.slice(0, objetivo);
    };

    const dibujar = (ahora: number) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.05);
      ultimo = ahora;
      ctx.clearRect(0, 0, ancho, alto);
      for (const c of copos) {
        c.y += c.v * dt;
        c.fase += dt * 0.9;
        c.x += Math.sin(c.fase) * 12 * dt;
        c.giro += dt * 0.4;
        if (c.y > alto + 10) Object.assign(c, nuevoCopo(false));
        if (c.cristal) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.giro);
          ctx.lineCap = "round";
          for (const [color, grosor] of [
            ["rgba(120,150,180,0.35)", 2.6],
            ["rgba(255,255,255,0.95)", 1.2],
          ] as const) {
            ctx.strokeStyle = color;
            ctx.lineWidth = grosor;
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
              const a = (i * Math.PI) / 3;
              ctx.moveTo(-Math.cos(a) * c.r, -Math.sin(a) * c.r);
              ctx.lineTo(Math.cos(a) * c.r, Math.sin(a) * c.r);
            }
            ctx.stroke();
          }
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r + 0.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(120,150,180,0.22)";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.fill();
        }
      }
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
 * - Nieve suave por encima del contenido, sin bloquear clics, con un botón
 *   pequeño abajo a la izquierda para pararla (se recuerda).
 * - Gorros de Papá Noel, muérdago y arbolitos en las esquinas de los botones.
 * - Una galleta de jengibre que se asoma desde abajo de vez en cuando.
 *
 * Con «reducir movimiento» del sistema no hay nieve ni galleta: solo los
 * adornos, quietos. Todo es decorativo (`aria-hidden`) y no toca el HTML del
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
    raiz.style.setProperty("--adorno-gorro", SVG_GORRO);
    raiz.style.setProperty("--adorno-muerdago", SVG_MUERDAGO);
    raiz.style.setProperty("--adorno-arbol", SVG_ARBOL);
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

  if (reducido) return null;

  return (
    <>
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
