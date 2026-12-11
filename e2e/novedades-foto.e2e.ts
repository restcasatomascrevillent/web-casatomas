/**
 * E2E del botón «Ver cartel» de las novedades (`ver_foto`): abre la foto de
 * `foto_boton_url` en un visor del tamaño de la foto, entera en pantalla, con
 * zoom para leer la letra pequeña. A 390 y 1440 px, contra el build SSG real.
 *
 * La foto la sirve este test (`e2e/fixtures/cartel-e2e.jpg`, 718 × 1508, alta
 * y estrecha como el cartel de Nochevieja): la ruta de la página manda sobre
 * la del contexto, que aborta todo lo de fuera.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { translations as es } from "../src/i18n/languages/es";
import { abrirDialogo, caja, esperarDialogoQuieto, expect, seccion, tarjeta, test } from "./novedades-comun";

const CARTEL = "Menú de Nochevieja";
const SIN_FOTO = "Cartel sin foto";
const FOTO = readFileSync(path.resolve(process.cwd(), "e2e/fixtures/cartel-e2e.jpg"));
const PROPORCION = 718 / 1508;
const textos = es.novedades.botones;

for (const [ancho, alto] of [
  [390, 844],
  [1440, 900],
] as const) {
  test.describe(`${ancho}px`, () => {
    test.use({ viewport: { width: ancho, height: alto } });

    test("«Ver cartel» abre la foto entera en una ventana de su tamaño, con zoom", async ({ page, erroresJs: _ }) => {
      await page.route("https://fotos-e2e.casatomas.test/**", (route) =>
        route.fulfill({ status: 200, contentType: "image/jpeg", body: FOTO }),
      );
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await seccion(page).scrollIntoViewIfNeeded();

      // Sin una foto https, el botón no sale.
      await expect(tarjeta(page, SIN_FOTO).getByRole("button")).toHaveCount(0);

      const boton = tarjeta(page, CARTEL).getByRole("button", { name: `${textos.verFoto} — ${CARTEL}` });
      await expect(boton).toBeVisible();
      expect((await caja(boton)).height).toBeGreaterThanOrEqual(44);

      const visor = await abrirDialogo(page, boton, CARTEL);
      const foto = visor.getByRole("img", { name: CARTEL });
      await expect(foto).toBeVisible();
      await expect.poll(() => foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(718);
      await esperarDialogoQuieto(visor);

      // La ventana se ajusta a los bordes de la foto (sin marco ni relleno).
      const cajaVisor = await caja(visor);
      const cajaFoto = await caja(foto);
      expect(Math.abs(cajaVisor.width - cajaFoto.width)).toBeLessThan(1);
      expect(Math.abs(cajaVisor.height - cajaFoto.height)).toBeLessThan(1);
      // Entera en pantalla, sin deformar, y lo más grande que cabe.
      expect(cajaFoto.y).toBeGreaterThanOrEqual(0);
      expect(cajaFoto.y + cajaFoto.height).toBeLessThanOrEqual(alto);
      expect(cajaFoto.x).toBeGreaterThanOrEqual(0);
      expect(cajaFoto.x + cajaFoto.width).toBeLessThanOrEqual(ancho);
      expect(Math.abs(cajaFoto.width / cajaFoto.height - PROPORCION)).toBeLessThan(0.01);
      // Ocupa todo el alto o todo el ancho que deja libre (1 rem arriba y abajo, 0,75 a los lados).
      expect(cajaFoto.height > alto - 40 || cajaFoto.width > ancho - 30).toBe(true);

      // La X va encima de la foto, en su esquina, y mide 44 px.
      const cerrar = visor.getByRole("button", { name: textos.cerrar });
      const cajaX = await caja(cerrar);
      expect(cajaX.width).toBeGreaterThanOrEqual(44);
      expect(cajaX.x + cajaX.width).toBeLessThanOrEqual(cajaFoto.x + cajaFoto.width);
      expect(cajaX.y).toBeGreaterThanOrEqual(cajaFoto.y);

      await page.screenshot({ path: test.info().outputPath(`visor-${ancho}.png`) });

      // Ampliar: la foto crece ×2,2 y la ventana sigue del mismo tamaño.
      await visor.getByRole("button", { name: textos.ampliar }).click();
      await expect.poll(async () => (await caja(foto)).width).toBeGreaterThan(cajaFoto.width * 2);
      const marco = visor.getByTestId("visor-foto-marco");
      const cajaMarco = await caja(marco);
      expect(Math.abs(cajaMarco.width - cajaFoto.width)).toBeLessThan(1.5);
      expect(Math.abs(cajaMarco.height - cajaFoto.height)).toBeLessThan(1.5);
      expect(await marco.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
      await page.screenshot({ path: test.info().outputPath(`visor-zoom-${ancho}.png`) });

      // Y vuelve a verse entera.
      await visor.getByRole("button", { name: textos.verEntera }).click();
      await expect.poll(async () => Math.round((await caja(foto)).width)).toBe(Math.round(cajaFoto.width));

      // Esc cierra y el foco vuelve al botón.
      await page.keyboard.press("Escape");
      await expect(visor).toBeHidden();
      await expect(boton).toBeFocused();
    });
  });
}
