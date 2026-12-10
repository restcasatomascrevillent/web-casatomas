/**
 * Fotos de los platos con el fondo nuevo «Azul Casa Tomás» (preview C, 10/12/2026).
 *
 * El dueño eligió en la demo (`?fondo=c`) el fondo C para todas las fotos de la
 * carta: los platos claros sobre el azul pizarra de la web (#394147) y los
 * oscuros o de color sobre blanco hueso. Las 72 fotos ya recortadas van en
 * `public/fotos-carta/` y se sirven desde la propia web; la base de datos y
 * Storage no cambian (las fotos doradas siguen ahí, por si hay que volver).
 *
 * Cada entrada es el fichero de Storage del que salió la foto nueva y su `?t=`
 * de entonces. Si el panel sube después otra foto para ese plato (el `?t=`
 * crece o cambia el nombre del fichero), manda la nueva: esta tabla no la tapa.
 *
 * `SIN_FOTO`: platos cuya foto no se enseña («Ajo y tomate», a petición del
 * dueño). Sale en la carta como plato sin foto hasta que se suba otra.
 */

/** Carpeta de `public/` con las fotos nuevas. */
export const RUTA_FOTOS_FONDO_NUEVO = "/fotos-carta/";

/** Fichero en Storage (`platos/<fichero>`) → `?t=` de la foto a partir de la que se hizo la nueva. */
const FONDO_NUEVO: Readonly<Record<string, number>> = {
  "01cb6bf9-14f8-4d81-aa3d-1213634790ea-carta-webp.webp": 1793645288182, // Tartar de atún rojo
  "060a66f6-ec96-4aa4-8cd2-8b57a7f625c4-carta-webp.webp": 1793645288182, // Atún ijada
  "0621b106-3b12-4d0c-96e0-8a5f06ef444f-v2-carta-jpg.webp": 1794660983000, // Navajas
  "0bab868e-60a9-4922-90db-995cc047182f-carta-webp.webp": 1793645288182, // Sorbete limón, frambuesa
  "0cc31817-e8d9-45e4-bd53-41f5f1772b25-carta-webp.webp": 1793645288182, // Pulpo a la gallega
  "0d715ac6-9968-44bd-8ec1-d18a30ecd922-carta-webp.webp": 1793645288182, // Mollejas de cordero
  "111e2e2d-5357-47c2-baf2-3e7a72ea4579-carta-webp.webp": 1793645288182, // Chuletón ternera
  "11946b9c-75ab-4060-b9dc-e263e56b2789-carta-webp.webp": 1794253611067, // Gilda de antxoa del Cantábrico (unid)
  "158ccf9e-58e1-4879-befd-9341b7ed77c4-carta-webp.webp": 1793645288182, // Arroz meloso de bogavante
  "172e21c0-1c80-44ce-be82-d9fb81808bd9-carta-webp.webp": 1793645288182, // Croqueta de chuletón de vaca
  "177e78a7-4c1d-4e43-85db-8a6d94dc6623-carta-webp.webp": 1794253616330, // Pan de cristal
  "1784dde4-2534-4bd7-83f6-8eb1371963c9-carta-webp.webp": 1793645288182, // Pulpo rebozado con mahonesa hoisin y salsa kimchi
  "1894380f-9d05-49e0-b5e2-944c53ae9f17-carta-webp.webp": 1793645288182, // Tomate con capellán
  "19106abc-e451-4584-b59e-8b5155e03b25-carta-webp.webp": 1793645288182, // Torrija de brioche de mantequilla con crema de turrón y helado de vainilla
  "19a05c55-ad76-4ae7-a6f9-a4e5c71e7fc0-carta-webp.webp": 1794256279171, // Chuletón vaca madurada 60 días
  "1d4efe10-da06-4e17-a7c7-9f0b179352ea-carta-webp.webp": 1793645288182, // Pulpo al horno estilo murciano
  "1d9f94f5-b212-4f07-a550-a9d1d9af7564-carta-webp.webp": 1793645288182, // Rape con ajetes tiernos
  "20dbb506-0b68-4275-b9bc-3bdfe170127d-carta-webp.webp": 1793645288182, // Zamburiñas
  "210e8fe2-a514-45e5-acda-28c23143f775-carta-webp.webp": 1794253680991, // Percebes
  "215b89c6-7696-412f-a0bb-c01c5ce613f0-carta-webp.webp": 1793645288182, // Ensalada parmesano
  "29afe945-4fae-4355-943c-7826c3077c94-carta-webp.webp": 1793645288182, // Ensaladilla de pulpo con pan al carbón
  "2fb43dcc-0ab4-4a44-934d-afdc7511c2a7-carta-png.webp": 1793645288182, // Pluma de bellota 5J
  "336ddc2f-be24-4894-9790-40cfc68afa48-carta-png.webp": 1794510205000, // Tosta de atún rojo con trufa
  "34f555a4-1742-47df-ad91-7bc16c44e6a0-carta-webp.webp": 1793645288182, // Pulpo a la parrilla de carbón sobre fondo de tomate asado a las brasas
  "35745424-2b7a-41a2-b9c0-a31fc68b0770-carta-webp.webp": 1793645288182, // Tarta de chocolate con galletas
  "366a1ac5-fc92-44cb-b4d2-488e63b5f1c2-carta-jpeg.jpg": 1794849853805, // Setas de temporada con verduras en escabeche tibio con huevo poche
  "383babb0-e229-44b8-93b8-c9a784c4f139-carta-webp.webp": 1794253678559, // Ensaladilla de quisquilla
  "3af7b684-09f4-4a5e-b3f4-157bfc7046a8-carta-webp.webp": 1793645288182, // Tarta Santiago
  "3fa61eef-82dc-4bf9-b8a7-cf5f773f384b-carta-png.webp": 1793645288182, // Berberechos
  "48d49c00-3c9f-45a3-b925-5591c9568819-carta-webp.webp": 1794253681791, // Tortitas de camarón
  "4c3bbc06-8682-40c7-addb-40f098d9e131-carta-webp.webp": 1793645288182, // Coulant de chocolate
  "4f4ddfd5-4934-40c5-92e7-8d18970e9d7c-carta-webp.webp": 1793645288182, // Crème brûlée con helado de yema tostada
  "5255a9bd-623b-4584-b209-61c8ec3bab64-carta-webp.webp": 1794253677585, // Cocochas de merluza al ajillo
  "551c0d88-7450-4933-8053-f3cf4017932f-carta-webp.webp": 1793645288182, // Caña gallega 2 und.
  "59c42ffa-4531-462b-8da3-81c431d2644e-carta-webp.webp": 1793645288182, // Bonito en escabeche
  "59ca1afc-6a55-472a-b705-75dd69691a18-carta-webp.webp": 1794253601663, // Jamón 100% bellota
  "5b8ae58c-2b26-4108-8c52-01b6e24dfd81-carta-webp.webp": 1793645288182, // E. Salazones
  "5bc6dc3f-2e1f-4250-ad59-369fa4f97601-carta-webp.webp": 1793645288182, // Lubina salvaje
  "5ca46e91-c2f1-41bc-8cb0-38863c66013e-carta-webp.webp": 1793645288182, // Sashimi de atún rojo con crema de tomate seco
  "5ca6acc1-dbc4-4b96-89e9-3d2b4cc745cd-carta-webp.webp": 1794253680372, // Parpatana de atún rojo a la parrilla
  "5f4574e6-4206-4c12-b360-71c9979db036-carta-webp.webp": 1794253624179, // Pan gallego
  "6696b2c2-a7de-4cd2-af4c-320dd86a7c03-carta-webp.webp": 1794253679562, // Mejillones al vapor
  "67910e37-68fc-4534-ae03-60858c00fffd-carta-webp.webp": 1794253649603, // Tomate con ventresca de bonito
  "67ab87c4-6a82-4e7b-9fe8-500ad4536d68-carta-webp.webp": 1793645288182, // Croqueta de gamba roja al ajillo
  "68af1276-c1d9-4356-8c21-bd210f4c82c7-carta-webp.webp": 1793645288182, // Anchoas El Capricho - Santoña
  "6bf74726-3043-4f67-ae55-ee6544cb4d93-carta-webp.webp": 1793645288182, // Flan
  "6d7bc7f9-0b65-4fad-b8e9-b0b4dd929895-carta-webp.webp": 1793645288182, // Tarta de queso de cabra con helado de frambuesa
  "742f9276-de2f-44e7-accd-e7557220ea65-carta-webp.webp": 1793645288182, // Solomillo gallego
  "746f38fd-fb51-4305-afa4-88805d54f41c-carta-webp.webp": 1793645288182, // Coulant de pistacho con helado de yogur
  "7a2f049a-8502-4cd3-a311-366651e851c2-carta-webp.webp": 1793645288182, // Paletilla asada al estilo tradicional
  "7b153dce-517e-4f31-821b-9e7d4e575549-carta-webp.webp": 1794510205000, // Arroz meloso de langosta
  "7bc22707-a7c7-4720-ab03-0d5ce55ccf38-carta-webp.webp": 1793645288182, // Lomo Sánchez Romero
  "849e82ef-b94d-4945-b6b3-bbf455cc0a2c-carta-webp.webp": 1793645288182, // Solomillo trinchado salteado con ajetes
  "8c950fd4-d9f7-4dae-9205-84dc834de27b-carta-webp.webp": 1793645288182, // Alcachofas fritas
  "8f18b98f-0865-404a-a390-9e219a067d50-carta-webp.webp": 1793645288182, // Gamba blanca
  "9193c979-d515-4ff4-a17a-d2a0c6d21e02-carta-webp.webp": 1793645288182, // Lenguado salvaje
  "93d222f9-9fec-4515-bedf-7231394599f8-carta-webp.webp": 1793645288182, // Milhoja de hojaldre caramelizado con crema pastelera y toffee
  "97fa2f61-25b9-4ce6-b0ca-0aac33ed8ded-carta-webp.webp": 1793645288182, // Gamba roja
  "9824015f-7d42-4b9f-bb0d-fd0867e5517f-carta-webp.webp": 1793645288182, // Croquetas de jamón ibérico
  "9ce1c0e7-cafc-4334-9b7c-a7db34f86824-carta-webp.webp": 1793645288182, // Gallo Pedro
  "9e8a3c23-bfe1-425a-b093-6366c7d09dd5-carta-webp.webp": 1793645288182, // Solomillo de ternera con foie y salsa PX
  "a586c8a4-3ee8-4295-96e0-b80ea9b50e43-carta-webp.webp": 1793645288182, // Ostras
  "a93f4553-eddf-4832-820e-49d9b0e21493-carta-webp.webp": 1793645288182, // Arroz con leche
  "a98d37d3-44e2-4064-8cc7-32aaa2e8a51f-carta-webp.webp": 1793645288182, // Revuelto de alcachofas crujientes con queso parmesano
  "b63bb33d-bb36-437a-bb17-0a385000eae6-carta-webp.webp": 1793645288182, // Cigala
  "bc1d0f7a-9b47-4e52-919f-80e2abf7819e-carta-webp.webp": 1794253682800, // Zamburiña a la parrilla con papada ibérica, yema curada y aceite de cebollino
  "cfddefb1-b6e4-4cf2-bf8c-a2b9a5a43262-carta-webp.webp": 1794256077456, // Entrecot de ternera nacional
  "d100ee2d-d277-4edb-b1cb-06b67fa339bd-carta-webp.webp": 1793645288182, // Cecina de wagyu
  "d248b77f-0b0a-4df1-813e-f0403f7d2cb6-carta-webp.webp": 1793645288182, // Calamar rebozado
  "d69eaeb6-0e18-42be-a91c-76060a820d7b-carta-webp.webp": 1794253661644, // Alcachofa a la parrilla con oreja, guanciale y queso Idiazábal
  "e4ffd7d0-6234-45f2-b319-d88bf8a867fb-carta-webp.webp": 1793645288182, // Arroz meloso de rape
  "e95f6966-dfc1-4e1b-bc82-516a1fac4cb0-carta-webp.webp": 1793645288182, // Ensaladilla de marisco
};

const SIN_FOTO: Readonly<Record<string, number>> = {
  "5af47fc0-d403-4c7e-9483-755fce9df0f4-carta-webp.webp": 1794253638434, // Ajo y tomate
};

const RE_FICHERO_STORAGE = /(?:^|\/)platos\/([^/?#]+)(?:\?([^#]*))?/;

/** `?t=` de la URL, o `null` si no lo trae. */
function marcaDeTiempo(consulta: string | undefined): number | null {
  if (!consulta) return null;
  const t = new URLSearchParams(consulta).get("t");
  const n = t === null ? NaN : Number(t);
  return Number.isFinite(n) ? n : null;
}

/** `true` si la URL es la misma foto de la tabla (no una subida después). */
function esLaMismaFoto(t: number | null, registrada: number): boolean {
  return t === null || t <= registrada;
}

/**
 * La foto que hay que enseñar para un `imagen_url` de un plato: la del fondo
 * nuevo si la hay, `""` (sin foto) para los de `SIN_FOTO` y, si no, la misma.
 */
export function fotoConFondoNuevo<V extends string | null | undefined>(url: V): V | string {
  if (!url) return url;
  const m = RE_FICHERO_STORAGE.exec(url.trim());
  if (!m) return url;
  const fichero = m[1];
  const t = marcaDeTiempo(m[2]);
  const oculta = SIN_FOTO[fichero];
  if (oculta !== undefined && esLaMismaFoto(t, oculta)) return "";
  const registrada = FONDO_NUEVO[fichero];
  if (registrada === undefined || !esLaMismaFoto(t, registrada)) return url;
  const id = fichero.replace(/-carta(?:-[a-z0-9]+)?\.[a-z0-9]+$/i, "");
  return `${RUTA_FOTOS_FONDO_NUEVO}${id}-carta-webp.webp`;
}

/** Los mismos platos con la foto de `fotoConFondoNuevo` (el objeto solo cambia si cambia la foto). */
export function conFotosFondoNuevo<T extends { imagen_url?: string | null }>(platos: T[]): T[] {
  return platos.map((plato) => {
    const foto = fotoConFondoNuevo(plato.imagen_url);
    return foto === plato.imagen_url ? plato : { ...plato, imagen_url: foto };
  });
}

/** ¿Es una de las fotos nuevas servidas por la web? */
export function esFotoFondoNuevo(url: string | null | undefined): boolean {
  return Boolean(url?.trim().startsWith(RUTA_FOTOS_FONDO_NUEVO));
}
