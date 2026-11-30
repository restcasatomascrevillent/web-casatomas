import { expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { useFiltrosCarta } from "@/hooks/useFiltrosCarta";

/** Pinta lo que depende de los filtros, como la lista de platos de `/carta/:categoria`. */
function Sonda() {
  const { filtros, conFiltros } = useFiltrosCarta();
  return (
    <p>
      <span data-testid="filtros">{filtros.length ? filtros.join(",") : "sin filtros"}</span>
      <a href={conFiltros("/carta/carnes")}>carnes</a>
    </p>
  );
}

const app = (ruta: string) => (
  <MemoryRouter initialEntries={[ruta]}>
    <Sonda />
  </MemoryRouter>
);

it("entrar con ?dietas= se hidrata sin errores y luego aplica los filtros (CAS-36/38/39)", async () => {
  // El HTML del build se prerenderiza sin query; Vercel lo sirve igual con `?dietas=`.
  const html = renderToString(app("/carta/entrantes-calientes"));
  const container = document.createElement("div");
  container.innerHTML = html;
  document.body.append(container);
  const errores: unknown[] = [];
  let root: ReturnType<typeof hydrateRoot>;
  await act(async () => {
    root = hydrateRoot(container, app("/carta/entrantes-calientes?dietas=celiaquia"), {
      onRecoverableError: (e) => errores.push(e),
    });
  });
  expect(errores).toEqual([]);
  expect(container.querySelector('[data-testid="filtros"]')?.textContent).toBe("celiaquia");
  expect(container.querySelector("a")?.getAttribute("href")).toBe("/carta/carnes?dietas=celiaquia");
  await act(async () => root.unmount());
  container.remove();
});

it("montada sin hidratar (navegando dentro de la web), aplica los filtros desde el primer render", () => {
  render(app("/carta/entrantes-calientes?dietas=celiaquia,lactosa"));
  expect(screen.getByTestId("filtros").textContent).toBe("celiaquia,lactosa");
});
