import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { conFotosFondoNuevo, esFotoFondoNuevo, fotoConFondoNuevo } from "@/lib/fotos-carta-fondo";
import { esFotoCarta, imagenOptimizada, resolverImagen } from "@/lib/carta-ssg";

const STORAGE = "https://haqmmdfdzzatdnrrcgez.supabase.co/storage/v1/object/public/platos";
const GALLO = "9ce1c0e7-cafc-4334-9b7c-a7db34f86824";
const PLUMA = "2fb43dcc-0ab4-4a44-934d-afdc7511c2a7"; // su foto en Storage es `-carta-png.webp`
const AJO = "5af47fc0-d403-4c7e-9483-755fce9df0f4";

describe("fotos de la carta con el fondo nuevo (C)", () => {
  it("cambia la foto de Storage por la del fondo nuevo, también sin `?t=` o desde otro proyecto", () => {
    const nueva = `/fotos-carta/${GALLO}-carta-webp.webp`;
    expect(fotoConFondoNuevo(`${STORAGE}/${GALLO}-carta-webp.webp?t=1793645288182`)).toBe(nueva);
    expect(fotoConFondoNuevo(`${STORAGE}/${GALLO}-carta-webp.webp`)).toBe(nueva);
    expect(
      fotoConFondoNuevo(`https://sfonaclosuafvlhutkon.supabase.co/storage/v1/object/public/platos/${GALLO}-carta-webp.webp?t=1`),
    ).toBe(nueva);
    expect(fotoConFondoNuevo(`platos/${GALLO}-carta-webp.webp`)).toBe(nueva);
    expect(fotoConFondoNuevo(`${STORAGE}/${PLUMA}-carta-png.webp?t=1793645288182`)).toBe(
      `/fotos-carta/${PLUMA}-carta-webp.webp`,
    );
  });

  it("si el panel sube otra foto después (`?t=` mayor u otro fichero), manda la nueva", () => {
    const despues = `${STORAGE}/${GALLO}-carta-webp.webp?t=1893645288182`;
    expect(fotoConFondoNuevo(despues)).toBe(despues);
    const otroFichero = `${STORAGE}/${GALLO}-carta.webp?t=1`;
    expect(fotoConFondoNuevo(otroFichero)).toBe(otroFichero);
  });

  it("«Ajo y tomate» sale sin foto, salvo que se suba otra", () => {
    expect(fotoConFondoNuevo(`${STORAGE}/${AJO}-carta-webp.webp?t=1794253638434`)).toBe("");
    const nueva = `${STORAGE}/${AJO}-carta-webp.webp?t=1894253638434`;
    expect(fotoConFondoNuevo(nueva)).toBe(nueva);
    expect(resolverImagen(fotoConFondoNuevo(`${STORAGE}/${AJO}-carta-webp.webp`) as string, "https://x.supabase.co")).toBeNull();
  });

  it("deja igual los platos sin foto de la tabla y los vacíos", () => {
    const otra = `${STORAGE}/00000000-0000-0000-0000-000000000000-carta-webp.webp?t=1`;
    expect(fotoConFondoNuevo(otra)).toBe(otra);
    expect(fotoConFondoNuevo(null)).toBeNull();
    expect(fotoConFondoNuevo(undefined)).toBeUndefined();
    const platos = [{ id: "x", imagen_url: otra }, { id: "y" }];
    const r = conFotosFondoNuevo(platos);
    expect(r[0]).toBe(platos[0]);
    expect(r[1]).toBe(platos[1]);
  });

  it("la foto nueva es sticker, la web la sirve tal cual y el fichero existe en public/", () => {
    const url = fotoConFondoNuevo(`${STORAGE}/${GALLO}-carta-webp.webp`) as string;
    expect(esFotoFondoNuevo(url)).toBe(true);
    expect(esFotoCarta(url)).toBe(true);
    expect(resolverImagen(url, "https://x.supabase.co")).toBe(url);
    expect(imagenOptimizada(url, 640)).toBe(url);
    expect(existsSync(path.join(process.cwd(), "public", url))).toBe(true);
  });
});
