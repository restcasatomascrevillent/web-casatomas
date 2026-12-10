import { describe, expect, it } from "vitest";
import { adornoPara, enTemporadaNavidad, leerParamNavidad } from "@/lib/navidad";

describe("modo Navidad", () => {
  it("solo está en temporada del 1 de diciembre al 6 de enero", () => {
    expect(enTemporadaNavidad(new Date(2026, 10, 30))).toBe(false);
    expect(enTemporadaNavidad(new Date(2026, 11, 1))).toBe(true);
    expect(enTemporadaNavidad(new Date(2026, 11, 31, 23, 59))).toBe(true);
    expect(enTemporadaNavidad(new Date(2027, 0, 6, 23, 0))).toBe(true);
    expect(enTemporadaNavidad(new Date(2027, 0, 7))).toBe(false);
    expect(enTemporadaNavidad(new Date(2027, 6, 15))).toBe(false);
  });

  it("lee ?navidad=1 / ?navidad=0 y no inventa nada si no está", () => {
    expect(leerParamNavidad("?navidad=1")).toBe(true);
    expect(leerParamNavidad("?a=b&navidad=0")).toBe(false);
    expect(leerParamNavidad("?navidad=si")).toBeNull();
    expect(leerParamNavidad("")).toBeNull();
  });

  it("reparte gorro, muérdago y árbol en ciclo", () => {
    expect([0, 1, 2, 3].map(adornoPara)).toEqual(["gorro", "muerdago", "arbol", "gorro"]);
  });
});
