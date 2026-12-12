import { materialLibrary } from "./recommender/recommendationEngine.mjs";

/**
 * Lo que se puede probar en el visualizador: los materiales del asesor, menos
 * petiribí (se vende para escaleras, no como piso) y con los colores reales de
 * SPC en lugar del SPC genérico, que podía mostrar un tono que no se vende.
 *
 * `codigoCitriqs` es el código del catálogo web de Citriqs: rechaza la consulta
 * si no lo conoce, así que todos los colores de SPC viajan como "spc" y el
 * color va en el mensaje.
 *
 * Los colores son los de pisos-spc en productsCatalog.js (un test lo verifica).
 */
const SOLO_ESCALERAS = new Set(["petiribi"]);

const spc = (id, color, image) => ({
  id,
  label: `SPC ${color}`,
  family: "SPC",
  image,
  swatchPosition: "center",
  codigoCitriqs: "spc",
});

const spcColors = [
  spc("spc-grimesse", "Grimesse", "/images/productos/spc-grimesse.jpg"),
  spc("spc-arce-europeo", "Arce europeo", "/images/productos/spc-arce-europeo.jpg"),
  spc("spc-ocre", "Ocre", "/images/productos/spc-ocre.jpg"),
  spc("spc-roble-claro", "Roble claro", "/images/productos/spc-roble-claro.jpg"),
  spc("spc-roble-europeo", "Roble europeo", "/images/productos/spc-roble-europeo.jpg"),
  spc("spc-rustik-oak", "Rustik oak", "/images/productos/spc-rustik-oak.jpg"),
];

export const visualizerMaterials = materialLibrary
  .filter((m) => !SOLO_ESCALERAS.has(m.id))
  .flatMap((m) => (m.id === "spc" ? spcColors : [{ ...m, codigoCitriqs: m.id }]));

export const findVisualizerMaterial = (id) => visualizerMaterials.find((m) => m.id === id);

/** Si lo que recomendó el asesor se puede probar acá. */
export const canVisualize = (materialId) => visualizerMaterials.some((m) => m.codigoCitriqs === materialId);

/** La paleta, con lo que recomendó el asesor primero (para SPC, sus colores). */
export function paletteFor(materialId) {
  const recomendados = visualizerMaterials.filter((m) => m.codigoCitriqs === materialId);
  return [...recomendados, ...visualizerMaterials.filter((m) => m.codigoCitriqs !== materialId)];
}
