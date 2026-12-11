import { useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Loader2, X, ZoomIn, ZoomOut } from "lucide-react";

import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCerrarConAtras } from "@/hooks/useCerrarConAtras";
import { useTranslations } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface FotoNovedadDialogProps {
  /** Título de la novedad, ya en el idioma del visitante: nombra el visor y es el `alt` de la foto. */
  titulo: string;
  /** URL de la foto (`foto_boton_url`, ya validada con `parsearFotoBoton`). */
  src: string;
  /** El botón que lo abre. Va como `DialogTrigger` para que, al cerrar, el foco vuelva a él. */
  children: ReactNode;
}

/** Cuánto se acerca «Ampliar» respecto a la foto entera. */
export const FACTOR_ZOOM = 2.2;

/** Botones redondos sobre la foto, de 44 px como el resto de la web. */
const CLASE_BOTON_FLOTANTE =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-white/95 text-foreground shadow-lg transition hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

interface Tamano {
  ancho: number;
  alto: number;
}

/**
 * Visor de la foto de «Ver cartel» (p. ej. el cartel del menú de Nochevieja).
 *
 * La ventana mide exactamente lo que la foto: la foto entera cabe en la
 * pantalla (como mucho el alto y el ancho visibles, sin agrandarla más de su
 * tamaño real) y la ventana se ajusta a sus bordes, sin marco ni relleno. La X
 * va encima, en la esquina de la foto.
 *
 * Para leer la letra pequeña en el móvil, «Ampliar» (o tocar la foto) la
 * acerca ×2,2 justo donde se ha tocado, dentro de la misma ventana, y se
 * recorre arrastrando; «Ver entera» (o tocar otra vez) vuelve. El zoom con dos
 * dedos del navegador también funciona.
 *
 * Se cierra con la X, con Esc, pulsando fuera y con «atrás» del navegador o el
 * gesto de atrás del móvil (`useCerrarConAtras`), como el menú de la novedad.
 */
const FotoNovedadDialog = ({ titulo, src, children }: FotoNovedadDialogProps) => {
  const { t } = useTranslations();
  const textos = t.novedades.botones;
  const [abierto, setAbierto] = useState(false);
  const [cargada, setCargada] = useState(false);
  /** Tamaño de la foto entera en pantalla al ampliar (la ventana conserva ese tamaño); null = foto entera. */
  const [zoom, setZoom] = useState<Tamano | null>(null);
  /** Punto tocado (0–1 en cada eje) para centrar ahí el zoom. */
  const puntoRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const imagenRef = useRef<HTMLImageElement>(null);
  const visorRef = useRef<HTMLDivElement>(null);

  const cambiarAbierto = (valor: boolean) => {
    setAbierto(valor);
    if (!valor) setZoom(null);
  };
  useCerrarConAtras(abierto, () => cambiarAbierto(false), "fotoNovedad");

  const alternarZoom = (punto?: { x: number; y: number }) => {
    if (zoom) {
      setZoom(null);
      return;
    }
    const imagen = imagenRef.current;
    if (!imagen) return;
    const { width, height } = imagen.getBoundingClientRect();
    if (!width || !height) return;
    puntoRef.current = punto ?? { x: 0.5, y: 0.5 };
    setZoom({ ancho: width, alto: height });
  };

  const alPulsarFoto = (e: MouseEvent<HTMLImageElement>) => {
    const caja = e.currentTarget.getBoundingClientRect();
    if (zoom) {
      setZoom(null);
      return;
    }
    alternarZoom({
      x: caja.width ? (e.clientX - caja.left) / caja.width : 0.5,
      y: caja.height ? (e.clientY - caja.top) / caja.height : 0.5,
    });
  };

  // Una foto que ya estaba en la caché puede terminar de cargar antes de que
  // React enganche `onLoad`.
  useLayoutEffect(() => {
    const imagen = imagenRef.current;
    if (abierto && imagen?.complete && imagen.naturalWidth > 0) setCargada(true);
  }, [abierto]);

  // Al ampliar, el punto tocado queda en el centro de la ventana.
  useLayoutEffect(() => {
    const visor = visorRef.current;
    if (!zoom || !visor) return;
    const { x, y } = puntoRef.current;
    visor.scrollLeft = x * zoom.ancho * FACTOR_ZOOM - zoom.ancho / 2;
    visor.scrollTop = y * zoom.alto * FACTOR_ZOOM - zoom.alto / 2;
  }, [zoom]);

  return (
    <Dialog open={abierto} onOpenChange={cambiarAbierto}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      {/* `w-auto` + `block`: la ventana encoge hasta el tamaño de la foto.
          Sin fondo, borde ni relleno: lo que se ve es la foto. */}
      <DialogContent
        hideCloseButton
        aria-describedby={undefined}
        data-testid="visor-foto-novedad"
        className="block w-auto max-w-none max-h-none gap-0 overflow-visible rounded-xl border-0 bg-transparent p-0 shadow-none sm:rounded-xl"
      >
        <DialogTitle className="sr-only">{titulo}</DialogTitle>

        {!cargada && (
          <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-white/10" role="status">
            <Loader2 className="h-8 w-8 animate-spin text-white" aria-hidden="true" />
          </div>
        )}

        <div
          ref={visorRef}
          data-testid="visor-foto-marco"
          className={cn(
            "overflow-hidden rounded-xl bg-white shadow-2xl",
            zoom && "overflow-auto overscroll-contain",
            !cargada && "invisible absolute",
          )}
          style={zoom ? { width: zoom.ancho, height: zoom.alto } : undefined}
        >
          <img
            ref={imagenRef}
            src={src}
            alt={titulo}
            decoding="async"
            draggable={false}
            onLoad={() => setCargada(true)}
            onClick={alPulsarFoto}
            className={cn(
              "block max-w-none select-none",
              zoom
                ? "h-auto cursor-zoom-out"
                : "h-auto w-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-1.5rem)] cursor-zoom-in",
            )}
            style={zoom ? { width: zoom.ancho * FACTOR_ZOOM } : undefined}
          />
        </div>

        {cargada && (
          <>
            <DialogClose className={cn(CLASE_BOTON_FLOTANTE, "absolute right-2 top-2")}>
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">{textos.cerrar}</span>
            </DialogClose>
            <button
              type="button"
              className={cn(CLASE_BOTON_FLOTANTE, "absolute bottom-2 right-2")}
              onClick={() => alternarZoom()}
              aria-pressed={zoom !== null}
            >
              {zoom ? <ZoomOut className="h-5 w-5" aria-hidden="true" /> : <ZoomIn className="h-5 w-5" aria-hidden="true" />}
              <span className="sr-only">{zoom ? textos.verEntera : textos.ampliar}</span>
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FotoNovedadDialog;
