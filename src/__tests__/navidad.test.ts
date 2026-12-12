import { describe, expect, it } from "vitest";
import { enTemporadaNavidad, fondoClaro, leerParamNavidad } from "@/lib/navidad";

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

  it("distingue fondos claros (bola dorada) de dorados u oscuros (bola de pizarra)", () => {
    expect(fondoClaro("rgb(255, 255, 255)")).toBe(true);
    expect(fondoClaro("rgba(0, 0, 0, 0)")).toBe(true);
    expect(fondoClaro("rgb(143, 106, 37)")).toBe(false);
    expect(fondoClaro("rgb(58, 65, 72)")).toBe(false);
  });
});
