import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { fotoVinoConFondoCrema, RUTA_FOTOS_VINOS_CREMA } from "@/lib/fotos-vinos-fondo";

const BASE = "https://haqmmdfdzzatdnrrcgez.supabase.co/storage/v1/object/public/vinos/";
// Aalto 2021: foto del panel con `?t=`.
const AALTO = "8c1c87f9-502f-4d14-b1d9-8c35ff58b640-carta-webp.webp";
const AALTO_ID = "5bcf2f8f-f152-41f7-b583-45614728e928";
// Aalto PS 2022: foto sin `?t=`.
const AALTO_PS = "43187593-0677-4f4b-9583-a3838dabd7f2-carta.webp";

describe("fotoVinoConFondoCrema", () => {
  it("cambia la foto registrada por la versión en crema de la web", () => {
    const nueva = fotoVinoConFondoCrema(`${BASE}${AALTO}?t=1793645288182`);
    expect(nueva).toBe(`${RUTA_FOTOS_VINOS_CREMA}${AALTO_ID}-carta.webp`);
    expect(existsSync(join("public", nueva as string))).toBe(true);
    expect(fotoVinoConFondoCrema(`${BASE}${AALTO_PS}`)).toBe(`${RUTA_FOTOS_VINOS_CREMA}43187593-0677-4f4b-9583-a3838dabd7f2-carta.webp`);
  });

  it("si el panel sube otra foto después, manda la nueva", () => {
    expect(fotoVinoConFondoCrema(`${BASE}${AALTO}?t=1799999999999`)).toBe(`${BASE}${AALTO}?t=1799999999999`);
    expect(fotoVinoConFondoCrema(`${BASE}otro-fichero-carta.webp`)).toBe(`${BASE}otro-fichero-carta.webp`);
  });

  it("deja igual las URL vacías o de otros buckets", () => {
    expect(fotoVinoConFondoCrema(null)).toBeNull();
    expect(fotoVinoConFondoCrema("")).toBe("");
    const plato = `${BASE.replace("/vinos/", "/platos/")}${AALTO}`;
    expect(fotoVinoConFondoCrema(plato)).toBe(plato);
  });
});
