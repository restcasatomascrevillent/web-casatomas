import { useMemo, useSyncExternalStore } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cartaSSG } from '@/lib/carta-ssg';
import { filtrarPlatos, leerFiltros } from '@/lib/filtros-carta';
import type { ClaveFiltroDietetico } from '@/lib/alergenos';

const sinSuscripcion = () => () => {};

/**
 * `false` en el prerenderizado y mientras se hidrata; `true` justo después y en
 * cualquier montaje posterior (navegar dentro de la web).
 */
const useMontadoEnCliente = () =>
  useSyncExternalStore(sinSuscripcion, () => true, () => false);

/**
 * URL como fuente de verdad: enlaces, recarga, atrás y pestañas nuevas.
 *
 * Al hidratar se pinta SIN filtros, como el HTML prerenderizado (que nunca lleva
 * `?dietas=`), y los de la URL se aplican en el render siguiente. Si no, entrar
 * con un enlace `/carta/entrantes-calientes?dietas=celiaquia` daba los errores de
 * hidratación #425/#418/#422 y React repintaba la página entera (CAS-36/38/39).
 */
export function useFiltrosCarta() {
  const location = useLocation();
  const navigate = useNavigate();
  const montadoEnCliente = useMontadoEnCliente();
  const search = montadoEnCliente ? location.search : '';
  const filtros = useMemo(() => leerFiltros(search), [search]);
  const totales = useMemo(() => {
    const counts = new Map<string, number>();
    for (const plato of filtrarPlatos(cartaSSG.platos, filtros)) {
      const categoria = plato.categoria ?? '';
      counts.set(categoria, (counts.get(categoria) ?? 0) + 1);
    }
    return counts;
  }, [filtros]);
  const conFiltros = (ruta: string) => {
    const [base, hash] = ruta.split('#');
    const [pathname, query] = base.split('?');
    const params = new URLSearchParams(query);
    if (filtros.length) params.set('dietas', filtros.join(','));
    else params.delete('dietas');
    const search = params.toString();
    return pathname + (search ? '?' + search : '') + (hash ? '#' + hash : '');
  };
  const cambiar = (next: ClaveFiltroDietetico[]) => {
    const params = new URLSearchParams(location.search);
    if (next.length) params.set('dietas', next.join(',')); else params.delete('dietas');
    navigate({ pathname: location.pathname, search: params.toString(), hash: location.hash },
      { replace: true, preventScrollReset: true });
  };
  return { filtros, cambiar, conFiltros, totalCategoria: (clave: string) => totales.get(clave) ?? 0 };
}
