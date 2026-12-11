/**
 * Interruptor «Foto en la web» de cada plato y vino del panel (11/12/2026).
 *
 * Columna `mostrar_foto_web` de "Platos" y "Vinos" (migración 20261227100000
 * del panel). `false` = el dueño ha quitado la foto de la web sin borrarla: se
 * pinta como un plato o vino sin foto. Falla abierto: sin la columna (BD sin
 * la migración) o con cualquier otro valor, la foto se enseña como siempre.
 */
export const fotoQuitadaDeLaWeb = (fila: unknown): boolean =>
  !!fila && typeof fila === "object" && (fila as { mostrar_foto_web?: unknown }).mostrar_foto_web === false;

/** Ids con la foto quitada en una lista de filas (semilla del build). */
export const idsConFotoQuitada = (filas: readonly unknown[]): Set<string> =>
  new Set(
    filas
      .filter(fotoQuitadaDeLaWeb)
      .map((fila) => (fila as { id?: unknown }).id)
      .filter((id): id is string => typeof id === "string"),
  );
