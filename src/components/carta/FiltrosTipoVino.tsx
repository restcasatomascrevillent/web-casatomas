import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslations } from '@/i18n/LanguageProvider';
import { etiquetaTipoVino, TIPOS_VINO, tipoVino, type TipoVino } from '@/lib/tipos-vino';
import { cn } from '@/lib/utils';

interface OpcionFiltro {
  valor: string;
  etiqueta: string;
  nombreAccesible?: string;
  /** Contador de la píldora; sin él (p. ej. «Por tipo / Por bodega») no se pinta. */
  cantidad?: number;
}

interface BarraProps {
  opciones: OpcionFiltro[];
  seleccionado: string | null;
  onChange: (valor: string) => void;
  etiqueta: string;
}

/** Las dos barras comparten tamaño, selección y desplazamiento horizontal. */
export function BarraFiltrosVino({ opciones, seleccionado, onChange, etiqueta }: BarraProps) {
  const { language } = useTranslations();
  const carril = useRef<HTMLDivElement>(null);
  const [bordes, setBordes] = useState({ izquierda: false, derecha: false });
  const claveOpciones = opciones.map(opcion => `${opcion.valor}:${opcion.etiqueta}:${opcion.cantidad}`).join('|');
  const medir = useCallback(() => {
    const el = carril.current;
    if (!el) return;
    const izquierda = el.scrollLeft > 2;
    const derecha = el.scrollWidth - el.clientWidth - Math.max(0, el.scrollLeft) > 2;
    setBordes(actual => actual.izquierda === izquierda && actual.derecha === derecha ? actual : { izquierda, derecha });
  }, []);
  useEffect(() => {
    medir();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(medir);
    if (carril.current) observer?.observe(carril.current);
    window.addEventListener('resize', medir);
    return () => { observer?.disconnect(); window.removeEventListener('resize', medir); };
  }, [medir, claveOpciones, language]);
  useEffect(() => {
    const el = carril.current;
    const activo = el?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (el && activo && el.scrollWidth > el.clientWidth) {
      // Solo mueve la barra: scrollIntoView también desplazaría la página.
      const distancia = activo.getBoundingClientRect().left - el.getBoundingClientRect().left;
      if (distancia < 8 || distancia + activo.offsetWidth > el.clientWidth - 8) {
        el.scrollLeft += distancia - (el.clientWidth - activo.offsetWidth) / 2;
      }
    }
    medir();
  }, [seleccionado, claveOpciones, language, medir]);
  const desplazar = (direccion: number) => {
    const el = carril.current;
    if (!el) return;
    el.scrollBy({ left: direccion * Math.max(120, el.clientWidth * .7),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const desplazamiento = {
    es: { anterior: 'Ver opciones anteriores', siguiente: 'Ver más opciones' },
    en: { anterior: 'Show previous options', siguiente: 'Show more options' },
    fr: { anterior: 'Voir les options précédentes', siguiente: "Voir plus d’options" },
  }[language];
  return (
    <div className="relative mx-auto w-full min-w-0 max-w-full sm:w-fit">
      <div ref={carril} onScroll={medir} role="group" aria-label={etiqueta} className="mx-auto flex w-full min-w-0 max-w-full gap-1.5 overflow-x-auto overscroll-x-contain rounded-xl border border-border/60 bg-muted/30 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-fit">
        {opciones.map(opcion => {
          const activo = seleccionado === opcion.valor;
          return (
            <Button
              key={opcion.valor}
              type="button"
              variant="ghost"
              // Empieza por el texto visible («Tintos 207»): quien dicta «pulsar Tintos 207» lo encuentra
              // (WCAG 2.5.3). El nombre largo, si lo hay, va detrás.
              aria-label={`${opcion.etiqueta}${opcion.cantidad === undefined ? '' : ` ${opcion.cantidad}`}${opcion.nombreAccesible && opcion.nombreAccesible !== opcion.etiqueta ? `, ${opcion.nombreAccesible}` : ''}`}
              title={opcion.nombreAccesible ?? opcion.etiqueta}
              aria-pressed={activo}
              onClick={() => onChange(opcion.valor)}
              className={cn(
                'h-11 shrink-0 justify-center gap-2 rounded-lg border px-2.5 py-0 font-sans text-xs font-medium tracking-normal hover:text-foreground sm:text-sm',
                activo ? 'border-accent/30 bg-background text-foreground shadow-sm hover:bg-background' : 'border-transparent text-muted-foreground hover:bg-background/70',
              )}
            >
              <span className={cn('min-w-0', activo && 'font-semibold')}>{opcion.etiqueta}</span>
              {/* Un espacio entre etiqueta y contador: el texto visible es «Tintos 108» (axe lo compara sin espacios con el nombre accesible). En un contenedor flex no se pinta. */}
              {opcion.cantidad !== undefined && ' '}
              {opcion.cantidad !== undefined && <span aria-hidden="true" className={cn('shrink-0 rounded-md bg-foreground/5 px-1.5 py-0.5 text-xs leading-none tabular-nums', activo ? 'font-semibold text-foreground' : 'text-muted-foreground')}>{opcion.cantidad}</span>}
            </Button>
          );
        })}
      </div>
      {bordes.izquierda && <div className="pointer-events-none absolute inset-y-px left-px flex w-14 items-center justify-start rounded-l-xl bg-gradient-to-r from-background via-background/95 to-transparent">
        <button type="button" aria-label={desplazamiento.anterior} onClick={() => desplazar(-1)} className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>}
      {bordes.derecha && <div className="pointer-events-none absolute inset-y-px right-px flex w-14 items-center justify-end rounded-r-xl bg-gradient-to-l from-background via-background/95 to-transparent">
        <button type="button" aria-label={desplazamiento.siguiente} onClick={() => desplazar(1)} className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>}
    </div>
  );
}

interface SelectorProps {
  opciones: { valor: string; etiqueta: string; icono: LucideIcon }[];
  seleccionado: string;
  onChange: (valor: string) => void;
  etiqueta: string;
}

/**
 * Interruptor de dos posiciones («Por tipo / Por bodega»): una píldora con las
 * dos mitades iguales y su icono; la elegida va en dorado. No filtra, cambia
 * cómo se ordena la lista, así que no se parece a las barras de filtros.
 */
export function SelectorAgrupacionVinos({ opciones, seleccionado, onChange, etiqueta }: SelectorProps) {
  return (
    <div role="group" aria-label={etiqueta} className="mx-auto grid w-full max-w-xs auto-cols-fr grid-flow-col gap-1 rounded-full border border-border/60 bg-muted/30 p-1 sm:max-w-sm">
      {opciones.map(({ valor, etiqueta: texto, icono: Icono }) => {
        const activo = seleccionado === valor;
        return (
          <Button
            key={valor}
            type="button"
            variant="ghost"
            aria-pressed={activo}
            onClick={() => onChange(valor)}
            className={cn(
              'h-11 min-w-0 justify-center gap-2 rounded-full px-4 py-0 font-sans text-sm font-medium tracking-normal transition-colors',
              activo
                ? 'bg-accent text-accent-foreground shadow-sm hover:bg-accent-hover hover:text-accent-foreground'
                : 'text-muted-foreground hover:bg-background/70 hover:text-foreground',
            )}
          >
            <Icono aria-hidden="true" className={cn('h-4 w-4', !activo && 'text-accent')} />
            <span className="truncate">{texto}</span>
          </Button>
        );
      })}
    </div>
  );
}

interface Props {
  vinos: { categoria?: string | null }[];
  seleccionado: TipoVino | null;
  onChange: (tipo: TipoVino) => void;
}

const etiquetasCortas = {
  es: { todos: 'Todos', tinto: 'Tintos', blanco: 'Blancos', espumoso: 'Espumosos', rosado: 'Rosados', otro: 'Otros' },
  en: { todos: 'All', tinto: 'Reds', blanco: 'Whites', espumoso: 'Sparkling', rosado: 'Rosé', otro: 'Others' },
  fr: { todos: 'Tous', tinto: 'Rouges', blanco: 'Blancs', espumoso: 'Bulles', rosado: 'Rosés', otro: 'Autres' },
};

export default function FiltrosTipoVino({ vinos, seleccionado, onChange }: Props) {
  const { language } = useTranslations();
  const grupos = { es: 'Filtrar vinos por tipo', en: 'Filter wines by type', fr: 'Filtrer les vins par type' };
  const cantidades = vinos.reduce<Partial<Record<TipoVino, number>>>((total, vino) => {
    const tipo = tipoVino(vino.categoria);
    total[tipo] = (total[tipo] ?? 0) + 1;
    return total;
  }, { todos: vinos.length });
  const tipos = TIPOS_VINO.filter(tipo => tipo !== 'otro' || cantidades.otro).filter(tipo => tipo !== 'rosado' || cantidades.rosado);
  return <BarraFiltrosVino
    etiqueta={grupos[language]}
    opciones={tipos.map(tipo => ({ valor: tipo, etiqueta: etiquetasCortas[language][tipo], nombreAccesible: etiquetaTipoVino(tipo, language), cantidad: cantidades[tipo] ?? 0 }))}
    seleccionado={seleccionado}
    onChange={valor => onChange(valor as TipoVino)}
  />;
}
