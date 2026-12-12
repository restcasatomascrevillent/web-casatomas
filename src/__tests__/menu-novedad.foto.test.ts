import { describe, expect, it } from "vitest";

import { parsearBotonesNovedad, parsearFotoBoton } from "@/lib/menu-novedad";

describe("botón «Ver cartel» (ver_foto)", () => {
  const FOTO = "https://x.supabase.co/storage/v1/object/public/novedades/novedades/cartel-1.jpg";

  it("es un tipo de botón válido", () => {
    expect(parsearBotonesNovedad(["ver_foto", "llamar"])).toEqual(["ver_foto", "llamar"]);
  });

  it("solo acepta una foto https razonable", () => {
    expect(parsearFotoBoton(FOTO)).toBe(FOTO);
    expect(parsearFotoBoton(` ${FOTO} `)).toBe(FOTO);
    expect(parsearFotoBoton("http://x/a.jpg")).toBeNull();
    expect(parsearFotoBoton("javascript:alert(1)")).toBeNull();
    expect(parsearFotoBoton(undefined)).toBeNull();
    expect(parsearFotoBoton(`https://x/${"a".repeat(1000)}`)).toBeNull();
  });
});
