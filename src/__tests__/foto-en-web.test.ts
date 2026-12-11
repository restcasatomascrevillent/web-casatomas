/**
 * «Foto en la web» por plato y vino (panel, 11/12/2026): con `mostrar_foto_web`
 * a false la web trata la fila como sin foto; sin la columna, como siempre.
 */
import { describe, expect, it } from "vitest";
import { fotoQuitadaDeLaWeb, idsConFotoQuitada } from "@/lib/foto-en-web";
import { platosParaJsonLd } from "@/lib/carta-ssg";
import { separarPorFoto } from "@/pages/carta/Categoria";

const foto = (id: string) => `https://x.supabase.co/storage/v1/object/public/platos/${id}.webp`;

describe("foto quitada de la web", () => {
  it("solo un false explícito la quita (falla abierto)", () => {
    expect(fotoQuitadaDeLaWeb({ mostrar_foto_web: false })).toBe(true);
    expect(fotoQuitadaDeLaWeb({ mostrar_foto_web: true })).toBe(false);
    expect(fotoQuitadaDeLaWeb({})).toBe(false);
    expect(fotoQuitadaDeLaWeb({ mostrar_foto_web: null })).toBe(false);
    expect(fotoQuitadaDeLaWeb(null)).toBe(false);
  });

  it("semilla del build: los ids con la foto quitada", () => {
    expect([...idsConFotoQuitada([{ id: "a", mostrar_foto_web: false }, { id: "b" }])]).toEqual(["a"]);
  });

  it("el plato con la foto quitada va con los «sin foto»", () => {
    const platos = [{ id: "a", imagen_url: foto("a") }, { id: "b", imagen_url: foto("b") }];
    const { conFoto, sinFoto } = separarPorFoto(platos, true, new Set(["b"]));
    expect(conFoto.map((p) => p.id)).toEqual(["a"]);
    expect(sinFoto.map((p) => p.id)).toEqual(["b"]);
  });

  it("el JSON-LD no anuncia la foto de un plato quitado y deja la de los demás", () => {
    const visible = { id: "a", imagen_url: foto("a"), imagen_posicion_y: 40 };
    const quitado = { id: "b", imagen_url: foto("b"), imagen_posicion_y: 40, mostrar_foto_web: false };
    const [a, b] = platosParaJsonLd([visible, quitado], true);
    expect(a).toBe(visible);
    expect(b).not.toHaveProperty("imagen_url");
    expect(b).not.toHaveProperty("imagen_posicion_y");
  });
});
