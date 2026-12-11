import { useQuery } from "@tanstack/react-query";
import { cartaSSG } from "@/lib/carta-ssg";
import { idsConFotoQuitada } from "@/lib/foto-en-web";

/** Semilla: lo que decía cada plato al construir (el HTML prerenderizado sale con esto). */
const QUITADAS_BUILD = idsConFotoQuitada(cartaSSG.platos);

/**
 * Platos con «Foto en la web» apagado en el panel, leídos EN EL NAVEGADOR al
 * cargar la página. Mismo motivo que `useMostrarFotosPlatos`: `rebuild-webs`
 * hoy no llega a lanzar el deploy, así que sin esta lectura el interruptor no
 * se notaría hasta el siguiente despliegue manual.
 *
 * Si la lectura falla (red, columna aún sin crear → 400) se queda la semilla
 * del build, que sin la columna está vacía: todas las fotos se ven.
 */
export async function consultarFotosPlatosQuitadas(): Promise<Set<string>> {
  const SUPABASE_URL = ((import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "").replace(/\/+$/, "");
  const SUPABASE_KEY =
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
    "";
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("Supabase sin configurar");
  const respuesta = await fetch(
    `${SUPABASE_URL}/rest/v1/Platos?select=id&mostrar_foto_web=eq.false&limit=2000`,
    { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, Accept: "application/json" } },
  );
  if (!respuesta.ok) throw new Error(`Platos (fotos quitadas): HTTP ${respuesta.status}`);
  const filas = (await respuesta.json()) as { id?: unknown }[];
  if (!Array.isArray(filas)) throw new Error("Platos (fotos quitadas): respuesta inesperada");
  return new Set(filas.map((f) => f.id).filter((id): id is string => typeof id === "string"));
}

export const useFotosPlatosQuitadas = (): Set<string> => {
  const { data } = useQuery({
    queryKey: ["carta", "platos-foto-quitada"],
    queryFn: consultarFotosPlatosQuitadas,
    initialData: QUITADAS_BUILD,
    initialDataUpdatedAt: 0,
    staleTime: 60 * 1000,
    retry: 1,
  });
  return data ?? QUITADAS_BUILD;
};
