import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { LanguageProvider } from "@/i18n/LanguageProvider";

type Vino = { id: string; nombre: string; precio_eur: number; categoria: string; activado: boolean; restaurante: boolean; ubicacion_region: string; ubicacion_pais: string };
const mock = vi.hoisted(() => ({ filas: [] as Vino[], mapa: [] as Vino[], rangos: [] as number[][], error: false }));
vi.mock("@/lib/cookie-consent", () => ({ useMapsConsent: () => true, openCookiePreferences: vi.fn() }));
vi.mock("@/components/carta/MapaMundoVinos", () => ({ default: ({ vinos }: { vinos: Vino[] }) => {
  mock.mapa = vinos;
  return <div data-testid="mapa">{vinos.length}</div>;
} }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: () => {
  let desde = 0, hasta = 23;
  const filtros: [string, unknown][] = [];
  const query = {
    select: () => query, order: () => query,
    eq: (campo: string, valor: unknown) => { filtros.push([campo, valor]); return query; },
    is: (campo: string, valor: unknown) => { filtros.push([campo, valor]); return query; },
    range: (a: number, b: number) => { desde = a; hasta = b; mock.rangos.push([a, b]); return query; },
    then: (resolve: (valor: unknown) => unknown) => Promise.resolve({
      data: mock.error ? null : mock.filas.filter(v => filtros.every(([campo, valor]) => v[campo as keyof Vino] === valor)).slice(desde, hasta + 1),
      error: mock.error ? new Error("Error de lectura") : null,
    }).then(resolve),
  };
  return query;
} } }));

let CartaVinos: typeof import("@/components/carta/CartaVinos")["default"];
beforeAll(async () => {
  vi.stubEnv("VITE_MAPBOX_TOKEN", "token-de-prueba");
  CartaVinos = (await import("@/components/carta/CartaVinos")).default;
});

const base = { precio_eur: 30, activado: true, restaurante: true, ubicacion_region: "Castilla y León", ubicacion_pais: "España" };
const VINOS: Vino[] = [
  { ...base, id: "1", nombre: "Pago de Carraovejas 2022", categoria: "VINOS TINTOS — RIBERA DEL DUERO" },
  { ...base, id: "2", nombre: "Ossian 2021", categoria: "VINOS BLANCOS — IGP CASTILLA Y LEÓN" },
  { ...base, id: "3", nombre: "Alión 2020", categoria: "VINOS TINTOS — RIBERA DEL DUERO" },
  { ...base, id: "4", nombre: "Valbuena 5º 2019", categoria: "VINOS TINTOS — RIBERA DEL DUERO" },
  { ...base, id: "5", nombre: "Pazo Señorans", categoria: "VINOS BLANCOS — ALBARIÑO (Rías Baixas)", ubicacion_region: "Galicia" },
];

beforeEach(() => {
  sessionStorage.setItem("edad_vinos_confirmada", "true");
  mock.filas = VINOS; mock.mapa = []; mock.rangos = []; mock.error = false;
});
const pintar = () => render(<LanguageProvider><CartaVinos initialVinos={{ Todos: VINOS }} initialMapVinos={VINOS} /></LanguageProvider>);

describe("Carta de vinos: buscador por D.O. y vista por bodega (19/12/2026)", () => {
  it("«Por bodega» junta los vinos de la misma bodega bajo su nombre y deja el resto al final", async () => {
    pintar();
    const grupo = await screen.findByRole("group", { name: "Ver los vinos agrupados" });
    fireEvent.click(within(grupo).getByRole("button", { name: "Por bodega" }));
    const cabeceras = () => screen.queryAllByRole("heading", { level: 2 })
      .map(h => h.textContent)
      .filter(texto => /\d vinos?$/.test(texto ?? ""));
    await waitFor(() => expect(cabeceras()).toEqual(["Pago de Carraovejas2 vinos", "Vega Sicilia2 vinos", "Resto de vinos1 vino"]));
    // Volver a «Por tipo» quita las cabeceras.
    fireEvent.click(within(grupo).getByRole("button", { name: "Por tipo" }));
    await waitFor(() => expect(cabeceras()).toEqual([]));
  });

  it("el buscador encuentra por denominación sin tildes", async () => {
    pintar();
    fireEvent.change(await screen.findByRole("searchbox"), { target: { value: "rias baixas" } });
    await waitFor(() => expect(mock.mapa.map(v => v.id)).toEqual(["5"]));
  });
});
