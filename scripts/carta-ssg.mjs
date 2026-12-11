/**
 * Descarga la carta de platos de Supabase EN TIEMPO DE BUILD.
 *
 * Por qué existe:
 * hasta ahora la carta solo se pedía desde el navegador (`CartaPlatos.tsx`,
 * `CartaVinos.tsx`, `CartaBebidas.tsx`), así que el HTML que sirve Vercel no
 * contenía ni un solo nombre de plato. Este módulo lo resuelve en build y el
 * plugin `carta-ssg` de `vite.config.ts` lo expone como `virtual:carta-ssg`.
 *
 * Se usa `fetch` contra PostgREST en vez de `@supabase/supabase-js` a propósito:
 * el cliente de la app arranca temporizadores de refresco de sesión que pueden
 * dejar vivo el proceso de Node y colgar el build.
 *
 * La clave que consume es la anon/publishable (pública y de solo lectura: es su
 * uso previsto). Nunca viaja al navegador desde aquí — solo el resultado.
 */

import { ordenarPorOrdenEnCategoria } from '../src/lib/orden-carta.mjs';

/**
 * Columnas que se llevan al bundle.
 *
 * Las TRES tablas se piden con `select=*` y se filtran DESPUÉS con
 * `CAMPOS_SALIDA`: han ido ganando columnas (`imagen_url`, `nombre_en`,
 * `alergenos_en`…) que no están en `src/integrations/supabase/types.ts` (se
 * mantiene a mano y va desfasado), y pedir por nombre una columna inexistente
 * devuelve un 400 que rompería el build cada vez que alguien toque el esquema.
 * `Platos` iba con lista explícita y por eso añadir aquí un campo nuevo era
 * jugarse el despliegue; con `*` el build aguanta la deriva del esquema y es
 * este fichero el que decide qué se publica.
 *
 * Se incluye todo lo que las páginas necesitan para pintar una tarjeta
 * idéntica a la que devuelve Supabase en runtime — incluidos `imagen_posicion_y`
 * (encuadre de la foto) y `expanded` — para que el render del build y el del
 * navegador sean indistinguibles.
 */
const CAMPOS = {
  Platos: '*',
  Vinos: '*',
  Bebidas: '*',
};

/**
 * Claves que sobreviven al `select=*`. Todo lo demás se descarta.
 *
 * `alergenos_en` / `alergenos_fr` son la traducción de los alérgenos: UNA
 * columna de texto separado por comas, no un array (lo desmenuza
 * `normalizeAlergenos` en `src/lib/alergenos.ts`). Sin ellas el HTML estático
 * enseñaba los alérgenos en castellano aunque el visitante navegara en inglés.
 *
 * `orden` viaja en las tres para que el navegador pueda reordenar con el mismo
 * criterio cuando mezcla la semilla del build con lo que trae de Supabase
 * (`CartaVinos` siembra con estas filas y añade páginas en vivo).
 */
const CAMPOS_SALIDA = {
  Platos: [
    'id',
    'nombre', 'nombre_en', 'nombre_fr',
    'categoria', 'categoria_en', 'categoria_fr',
    'descripcion', 'descripcion_en', 'descripcion_fr',
    'precio_eur', 'unidad', 'orden',
    'imagen_url', 'imagen_posicion_y', 'expanded',
    // Columna nueva, aún sin crear en todas las BD: con `select=*` simplemente
    // no viene y aquí se descarta sin error.
    'video_url',
    // «Foto en la web» por plato (11/12/2026, migración 20261227100000 del panel):
    // solo viaja cuando es false (ver `descargarTabla`). Sin la columna no viene.
    'mostrar_foto_web',
    'ingredientes', 'sin_gluten_disponible',
    'etiquetas_dieteticas',
    // «Apto para celíacos» / «Apto sin lactosa» decididos a mano (10/11/2026, migración
    // 20261122093000 del panel). Con `select=*` en una BD sin esas columnas no vienen y se descartan.
    'apto_celiacos', 'apto_sin_lactosa',
    'alergenos_oficiales', 'alergenos_inferidos', 'alergenos_notas',
    'alergenos_en', 'alergenos_fr',
    'traducciones',
  ],
  Vinos: [
    'id',
    'nombre', 'nombre_en', 'nombre_fr',
    'categoria', 'categoria_en', 'categoria_fr',
    'descripcion', 'descripcion_en', 'descripcion_fr',
    'precio_eur', 'unidad', 'orden',
    'imagen_url', 'imagen_posicion_y', 'mostrar_foto_web',
    'denominacion_origen', 'ubicacion_region', 'ubicacion_pais',
    'alergenos_oficiales', 'alergenos_inferidos', 'alergenos_notas',
    'alergenos_en', 'alergenos_fr',
    'traducciones',
    // Copa y Parker (04/11/2026, migración 20261104140000 del panel). Con
    // `select=*` en una BD sin esas columnas no vienen y se descartan sin error.
    'copeo', 'precio_copa_eur', 'puntuacion_parker', 'puntuacion_parker_anada',
    // Texto de la puntuación («94+», «93–95»; 08/11/2026, migración 20261118100000
    // del panel). Solo verificadas y de la añada que se sirve; si no viene, se ignora.
    'puntuacion_parker_texto',
  ],
  Bebidas: [
    'id',
    'nombre', 'nombre_en', 'nombre_fr',
    'categoria', 'categoria_en', 'categoria_fr',
    'descripcion', 'descripcion_en', 'descripcion_fr',
    'precio_eur', 'tamano', 'orden',
    // Las bebidas SÍ tienen foto en la BD y no llegaba al HTML estático.
    'imagen_url',
    'traducciones',
  ],
};

/**
 * Orden de la CONSULTA, el mismo en las tres tablas: categoría, `orden` e `id`.
 *
 * `id` es el desempate único. Hoy casi todas las filas comparten categoría y
 * `orden` ("0" = sin ordenar desde el panel), y sin desempate Postgres puede
 * devolver los empates en otro orden en cada consulta: las páginas de 24 en 24
 * que piden `CartaVinos`/`CartaPlatos`/`CartaBebidas` repetirían u omitirían
 * filas, y la semilla del build no coincidiría con la primera página en vivo.
 * Es también el desempate que usa el panel, así que, hasta que el dueño
 * reordene una categoría, la web la enseña en el mismo orden que él ve.
 *
 * Dentro de cada categoría, `descargarTabla` además reordena por `orden`
 * NUMÉRICO (`ordenarPorOrdenEnCategoria`, `src/lib/orden-carta.mjs`): mientras
 * `orden` sea texto en `Platos` y `Vinos`, PostgREST lo ordena como texto
 * ("1", "10", "2"…). Cuando el panel la pase a entero, eso ya no cambia nada.
 */
const ORDEN = 'categoria.asc,orden.asc,id.asc';

/**
 * El MISMO filtro en las tres tablas y en los dos caminos.
 *
 * `restaurante=true` es la carta de Casa Tomás; `touza=true` es la del bar. Las
 * tres tablas tienen esa columna, pero hasta ahora solo `Platos` la filtraba
 * aquí y ningún componente la filtraba en runtime. No se notaba porque todas
 * las filas están marcadas, pero en cuanto el dueño desmarcara algo el plato
 * habría desaparecido del HTML estático y habría vuelto a aparecer al hidratar.
 * `CartaPlatos.tsx`, `CartaVinos.tsx` y `CartaBebidas.tsx` aplican ahora
 * `.eq('activado', true).is('restaurante', true)`, que es exactamente esto.
 */
const FILTROS = {
  Platos: 'activado=eq.true&restaurante=is.true',
  Vinos: 'activado=eq.true&restaurante=is.true',
  Bebidas: 'activado=eq.true&restaurante=is.true',
};

const vacio = (v) =>
  v === null || v === undefined || (typeof v === 'string' && v.trim() === '');

/**
 * Adelgaza cada fila:
 *  - Quita claves vacías (128 platos × ~8 nulls es peso muerto).
 *  - Quita las traducciones IDÉNTICAS al castellano: `resolveTranslatedItem` ya
 *    cae al valor base cuando la columna falta, así que el resultado que ve el
 *    visitante es exactamente el mismo.
 *  - Conserva el `?t=` de `imagen_url`: el panel lo cambia cada vez que se
 *    sube una foto nueva con el mismo nombre de archivo. Sin él la dirección no
 *    cambia y el navegador (y el optimizador de Vercel, que cachea 30 días)
 *    siguen enseñando la foto vieja.
 */
function compactar(fila, permitidas) {
  const salida = {};
  for (const [clave, valor] of Object.entries(fila)) {
    if (permitidas && !permitidas.has(clave)) continue;
    if (vacio(valor)) continue;
    if (Array.isArray(valor) && valor.length === 0) continue;
    if (valor === '[]') continue; // algún `alergenos_*` llega como el string "[]"
    if (typeof valor === 'object' && !Array.isArray(valor) && Object.keys(valor).length === 0) continue;

    const traducida = clave.match(/^(.+)_(en|fr)$/);
    if (traducida && fila[traducida[1]] === valor) continue;

    salida[clave] = valor;
  }
  return salida;
}

async function descargarTabla(baseUrl, key, tabla) {
  const select = Array.isArray(CAMPOS[tabla]) ? CAMPOS[tabla].join(',') : CAMPOS[tabla];
  const url =
    `${baseUrl}/rest/v1/${tabla}` +
    `?select=${encodeURIComponent(select)}` +
    `&${FILTROS[tabla]}` +
    `&order=${ORDEN}` +
    `&limit=2000`;

  let respuesta;
  try {
    respuesta = await fetch(url, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' },
    });
  } catch (causa) {
    throw new Error(
      `[carta-ssg] No se pudo contactar con Supabase para la tabla "${tabla}": ${causa.message}`,
      { cause: causa },
    );
  }

  if (!respuesta.ok) {
    throw new Error(
      `[carta-ssg] Supabase devolvió HTTP ${respuesta.status} para la tabla "${tabla}": ` +
      `${(await respuesta.text()).slice(0, 400)}`,
    );
  }

  const filas = await respuesta.json();
  if (!Array.isArray(filas) || filas.length === 0) {
    // Romper el build es deliberado: publicar una carta vacía y que Google la
    // indexe así es peor que no desplegar.
    throw new Error(
      `[carta-ssg] La tabla "${tabla}" devolvió 0 filas. Se aborta el build en vez de ` +
      `publicar una carta vacía. Revisa RLS, los filtros (${FILTROS[tabla]}) y los datos.`,
    );
  }
  const permitidas = CAMPOS_SALIDA[tabla] ? new Set(CAMPOS_SALIDA[tabla]) : null;
  // Antes de compactar: `orden` decide la posición aunque llegue vacío.
  return ordenarPorOrdenEnCategoria(filas).map((fila) => {
    const compacta = compactar(fila, permitidas);
    // «Foto en la web»: true es lo de siempre, no hace falta que viaje.
    if (compacta.mostrar_foto_web !== false) delete compacta.mostrar_foto_web;
    return compacta;
  });
}

/**
 * Interruptor «Fotos de platos en Casa Tomás» del panel (Gestor Web → Carta).
 *
 * Vive en `configuracion_web.mostrar_fotos_platos_casa_tomas` (fila única,
 * legible con la anon key; migración 20261001113700 de adminpanelct). Se lee
 * en build para que el HTML (botón de la foto, JSON-LD) salga ya con el valor
 * bueno, y el navegador lo vuelve a leer al cargar la página
 * (`useMostrarFotosPlatos`): así el interruptor se nota sin esperar a un
 * deploy (hoy `rebuild-webs` no llega a lanzarlos).
 *
 * FALLA ABIERTO: cualquier problema leyéndolo (tabla aún sin crear → 404
 * PGRST205, red, fila ausente, valor raro) deja las fotos VISIBLES, que es lo
 * de siempre. Solo un `false` explícito las oculta. Al contrario que la carta,
 * esto nunca rompe el build: no poder leer un ajuste cosmético no justifica
 * dejar de desplegar.
 *
 * @returns {Promise<boolean>}
 */
export async function leerMostrarFotosPlatos(baseUrl, key) {
  const url = `${baseUrl}/rest/v1/configuracion_web?select=mostrar_fotos_platos_casa_tomas&id=eq.true&limit=1`;
  try {
    const respuesta = await fetch(url, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' },
    });
    if (!respuesta.ok) {
      console.warn(
        `[carta-ssg] No se pudo leer configuracion_web (HTTP ${respuesta.status}); ` +
        'se publican las fotos de los platos (comportamiento por defecto).',
      );
      return true;
    }
    const filas = await respuesta.json();
    return !(Array.isArray(filas) && filas[0]?.mostrar_fotos_platos_casa_tomas === false);
  } catch (causa) {
    console.warn(
      `[carta-ssg] No se pudo leer configuracion_web (${causa?.message ?? causa}); ` +
      'se publican las fotos de los platos (comportamiento por defecto).',
    );
    return true;
  }
}

/**
 * Columnas de `configuracion_tienda` (fila única, `id = true`, legible con la
 * anon key; migración del panel) que se publican en el HTML de `/tienda`.
 * Se pide `select=*` por la misma razón que las tablas de la carta (una
 * columna nueva o renombrada no puede dar un 400 que rompa el build) y aquí se
 * queda solo lo que la página usa.
 */
const CAMPOS_TIENDA = ['activa', 'descuento_pct', 'vinos_excluidos', 'aviso', 'recogida'];

/**
 * Configuración de la tienda de vinos (`/tienda`) tal y como está al construir.
 * Es la semilla del HTML prerenderizado; el navegador la vuelve a leer al
 * cargar la página (`useConfigTienda`), así que un cambio en el panel se nota
 * sin esperar a un deploy.
 *
 * NUNCA rompe el build y NO falla abierto: si no se puede leer (tabla aún sin
 * crear en ese entorno → 404, red, fila ausente) devuelve `null` y la página
 * sale en el estado «comprobando», que el navegador resuelve con su propia
 * lectura (tienda abierta, o «no disponible» si tampoco la encuentra). Una
 * tienda que no se puede leer no debe anunciar precios de tienda.
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function leerConfiguracionTienda(baseUrl, key) {
  try {
    const respuesta = await fetch(`${baseUrl}/rest/v1/configuracion_tienda?select=*&id=eq.true&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' },
    });
    if (!respuesta.ok) {
      console.warn(`[carta-ssg] No se pudo leer configuracion_tienda (HTTP ${respuesta.status}); /tienda se prerenderiza sin configuración.`);
      return null;
    }
    const fila = (await respuesta.json())?.[0];
    if (!fila || typeof fila !== 'object') return null;
    return Object.fromEntries(CAMPOS_TIENDA.filter((campo) => campo in fila).map((campo) => [campo, fila[campo]]));
  } catch (causa) {
    console.warn(`[carta-ssg] No se pudo leer configuracion_tienda (${causa?.message ?? causa}); /tienda se prerenderiza sin configuración.`);
    return null;
  }
}

export async function leerVisibilidadMenuTapas(baseUrl, key) {
  try {
    const respuesta = await fetch(`${baseUrl}/rest/v1/configuracion_web?select=*&id=eq.true&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' },
    });
    if (!respuesta.ok) return { mostrarMenuDelDia: true, mostrarTapas: true, mostrarCartaBebidas: false };
    const filas = await respuesta.json();
    return {
      mostrarMenuDelDia: filas?.[0]?.mostrar_menu_dia_casa_tomas !== false,
      mostrarTapas: filas?.[0]?.mostrar_tapas_casa_tomas !== false,
      // Carta de Bebidas (11/11/2026): apagada salvo un `true` explícito del panel
      // (Gestor web › Carta › Bebidas). Sin la columna o sin poder leerla, apagada.
      mostrarCartaBebidas: filas?.[0]?.mostrar_carta_bebidas_casa_tomas === true,
      // Días y horas (04/11/2026). NULL o sin la columna = lo de siempre (lo decide
      // src/lib/horario-web.ts); aquí solo se copia lo guardado.
      horarioMenuDelDia: filas?.[0]?.horario_menu_dia_casa_tomas ?? null,
      horarioTapas: filas?.[0]?.horario_tapas_casa_tomas ?? null,
    };
  } catch {
    return { mostrarMenuDelDia: true, mostrarTapas: true, mostrarCartaBebidas: false };
  }
}

/**
 * Recuento por categoría, en el orden en que llegaron las filas.
 *
 * Es lo único que la portada y `/carta` necesitan saber de vinos y bebidas, así
 * que viaja en el módulo principal (unos cientos de bytes) mientras que las
 * 185 + 75 filas completas quedan en sus propios módulos virtuales, que solo
 * descarga quien abre esas páginas.
 */
function resumirPorCategoria(filas) {
  const porCategoria = new Map();
  for (const fila of filas) {
    const clave = fila.categoria ?? '';
    if (!clave) continue;
    porCategoria.set(clave, (porCategoria.get(clave) ?? 0) + 1);
  }
  return {
    total: filas.length,
    categorias: [...porCategoria].map(([nombre, total]) => ({ nombre, total })),
  };
}

/**
 * @param {{ url?: string, key?: string }} config
 * @returns {Promise<{generadoEn: string, platos: object[], vinos: object[], bebidas: object[], resumen: object, config: {mostrarFotosPlatos: boolean}, tienda: Record<string, unknown> | null}>}
 */
export async function fetchCartaSSG({ url, key }) {
  if (!url || !key) {
    throw new Error(
      '[carta-ssg] Faltan VITE_SUPABASE_URL y/o VITE_SUPABASE_PUBLISHABLE_KEY ' +
      '(o VITE_SUPABASE_ANON_KEY) al construir. Sin ellas la carta no puede prerenderizarse.',
    );
  }

  const baseUrl = url.replace(/\/+$/, '');
  const [platos, vinos, bebidas, mostrarFotosPlatos, visibilidadMenuTapas, tienda] = await Promise.all([
    descargarTabla(baseUrl, key, 'Platos'),
    descargarTabla(baseUrl, key, 'Vinos'),
    descargarTabla(baseUrl, key, 'Bebidas'),
    leerMostrarFotosPlatos(baseUrl, key),
    leerVisibilidadMenuTapas(baseUrl, key),
    leerConfiguracionTienda(baseUrl, key),
  ]);

  return {
    generadoEn: new Date().toISOString(),
    // `imagen_url` se conserva aunque las fotos estén apagadas: si el dueño
    // las vuelve a encender, el navegador las enseña sin esperar a un deploy.
    // El JSON-LD sí las omite (`platosParaJsonLd` en src/lib/carta-ssg.ts).
    platos,
    vinos,
    bebidas,
    resumen: { vinos: resumirPorCategoria(vinos), bebidas: resumirPorCategoria(bebidas) },
    config: { mostrarFotosPlatos, ...visibilidadMenuTapas },
    tienda,
  };
}

const RESUMEN_VACIO = { total: 0, categorias: [] };

/** Payloads vacíos para entornos sin red (vitest). Nunca se usan en `build`. */
export const CARTA_SSG_VACIA = {
  generadoEn: '',
  platos: [],
  resumen: { vinos: RESUMEN_VACIO, bebidas: RESUMEN_VACIO },
  // Bebidas encendidas solo aquí (dev sin red y tests): así las pruebas de siempre ven sus enlaces.
  // En un build de verdad manda `configuracion_web` (apagada por defecto).
  config: { mostrarFotosPlatos: true, mostrarCartaBebidas: true },
};
export const VINOS_SSG_VACIOS = { generadoEn: '', vinos: [] };
export const BEBIDAS_SSG_VACIAS = { generadoEn: '', bebidas: [] };
export const TIENDA_SSG_VACIA = { generadoEn: '', config: null };
export const TIENDA_VISIBLE_SSG_VACIA = { visible: null };

/**
 * La semilla de `useTiendaVisible` (enlaces a la tienda en el menú, el pie y
 * la tarjeta de cheques): `false` solo si el panel la apagó (`activa: false`
 * explícito), `true` si está encendida, `null` si el build no pudo leerla
 * (los enlaces se enseñan y el navegador lo resuelve con su propia lectura).
 *
 * @param {Record<string, unknown> | null | undefined} tienda fila de `leerConfiguracionTienda`
 * @returns {boolean | null}
 */
export function tiendaVisibleEnBuild(tienda) {
  if (!tienda || typeof tienda !== 'object') return null;
  return tienda.activa === false ? false : tienda.activa === true ? true : null;
}

