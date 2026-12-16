import { useEffect, useState } from "react";

/** Primera visita: se asoma a los pocos segundos; luego, cada 45–90 s. */
const PRIMERA_MS = 9000;
const ENTRE_MIN_MS = 45000;
const ENTRE_MAX_MS = 90000;
/** Lo que dura la animación `navidad-galleta-asoma` de `navidad.css`. */
const DURACION_MS = 6000;

/**
 * Galleta de jengibre que se asoma desde el borde de abajo, saluda con un
 * «¡Felices fiestas!» y se vuelve a esconder. Decorativa: no recibe clics ni
 * la leen los lectores de pantalla. Si la pestaña está en segundo plano se
 * salta el turno.
 */
const GalletaJengibre = ({ saludo }: { saludo: string }) => {
  const [visita, setVisita] = useState<{ n: number; izquierda: number } | null>(null);

  useEffect(() => {
    let temporizador = 0;
    let n = 0;
    const programar = (ms: number) => {
      temporizador = window.setTimeout(() => {
        if (!document.hidden) {
          // A la izquierda: la derecha es de los botones flotantes (Tomy, mesa).
          // En móvil, pegada al borde para no ponerse bajo los avisos flotantes.
          const margen = window.innerWidth < 640 ? 12 : 30;
          setVisita({ n: ++n, izquierda: 3 + Math.random() * margen });
          temporizador = window.setTimeout(() => {
            setVisita(null);
            programar(ENTRE_MIN_MS + Math.random() * (ENTRE_MAX_MS - ENTRE_MIN_MS));
          }, DURACION_MS);
        } else {
          programar(ENTRE_MIN_MS);
        }
      }, ms);
    };
    programar(PRIMERA_MS);
    return () => window.clearTimeout(temporizador);
  }, []);

  if (!visita) return null;

  return (
    <div key={visita.n} className="navidad-galleta" style={{ left: `${visita.izquierda}%` }} aria-hidden="true">
      <span className="navidad-galleta-saludo">{saludo}</span>
      <svg viewBox="0 0 64 80" width="64" height="80">
        <path
          d="M32 4c8 0 13 6 13 13 0 4-1.5 7-4 9.5 3 1 6 2.5 9.5 4.5 4 2.3 8 3 8.5 7 .5 4.5-4 6-8 4.5-2.5-1-5-2.5-7.5-3.5l.8 9c3 6 6 11 8.5 16.5 2 4.5-.5 8-4.5 8.5-3.5.5-5.5-2-7-5L32 59l-9.8 11c-1.5 3-3.5 5.5-7 5-4-.5-6.5-4-4.5-8.5 2.5-5.5 5.5-10.5 8.5-16.5l.8-9c-2.5 1-5 2.5-7.5 3.5-4 1.5-8.5 0-8-4.5.5-4 4.5-4.7 8.5-7 3.5-2 6.5-3.5 9.5-4.5C20.5 24 19 21 19 17c0-7 5-13 13-13z"
          fill="#b86b34"
          stroke="#8a4c20"
          strokeWidth="1.5"
        />
        <path d="M10.5 37c1.4 1.6 1.4 3.4 0 5M53.5 37c-1.4 1.6-1.4 3.4 0 5" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M17 66c1.5-1 3-1 4.5 0M42.5 66c1.5-1 3-1 4.5 0" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="27.5" cy="15" r="2" fill="#3b2412" />
        <circle cx="36.5" cy="15" r="2" fill="#3b2412" />
        <path d="M27 21c3 3 7 3 10 0" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="23.5" cy="19.5" r="1.8" fill="#e98a7a" opacity=".7" />
        <circle cx="40.5" cy="19.5" r="1.8" fill="#e98a7a" opacity=".7" />
        <path d="M27.5 29l4.5 2.5 4.5-2.5v5l-4.5-2.5-4.5 2.5z" fill="#c8102e" />
        <circle cx="32" cy="40" r="2.2" fill="#2e7d3c" />
        <circle cx="32" cy="48" r="2.2" fill="#c8102e" />
      </svg>
    </div>
  );
};

export default GalletaJengibre;
