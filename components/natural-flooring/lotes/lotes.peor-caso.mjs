// Datos de prueba para /lotes-navidenos?datos=… (solo en `next dev`): lo peor que puede cargar el local
// en lotes.mjs sin equivocarse. Sirven para revisar la guirnalda cada vez que se toque.
import { lotes as demo } from "./lotes.mjs";

const lote = (material, nombre, metros, precio, foto, extra = {}) => ({ id: `peor-${material}-${nombre}-${metros}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"), material, nombre, metros, precio, foto, ...extra });
const ilustrativa = (archivo) => ({ ilustrativa: true, foto: archivo });

const peor = [
  // Nombre comercial completo, como figura en la caja.
  lote("SPC", "Roble natural cepillado tabla ancha 12 mm", 128.25, 2865000, "/images/productos/spc-roble-europeo.jpg"),
  // Un resto chico: decimales en los metros y precio por m² más alto que el lote.
  lote("MDF", "Ipé", 0.75, 18500, undefined, ilustrativa("/images/productos/lotes/ilustrativa-mdf-roble.jpg")),
  // El local agrega un lote y todavía no mandó la foto.
  lote("MDF", "Wengue", 12, 240000),
  // Código de proveedor sin espacios, tal cual la etiqueta de la caja.
  lote("MDF", "Floorpan-Classic-AC4-Karayel", 22.4, 412000, "/images/productos/ml/mdf-fresno.jpg"),
  // El lote más grande que entra en el depósito: precio de 7 cifras.
  lote("SPC", "Gris cemento", 312, 7488000, "/images/productos/spc-gris-cemento.jpg", { encuadre: { objectPosition: "50% 100%", transform: "scale(1.65)", transformOrigin: "66% 100%" } }),
  // Un material que no es MDF ni SPC: el filtro no tiene botón para él.
  lote("Vinílico", "Pino nórdico", 18, 297000, undefined, ilustrativa("/images/productos/lotes/ilustrativa-mdf-crema.jpg")),
  // Vendido con foto ilustrativa: sello encima del cartel.
  lote("SPC", "Nogal", 17, 153000, undefined, { ...ilustrativa("/images/productos/lotes/ilustrativa-spc-nogal.jpg"), vendido: true }),
  ...demo.slice(0, 5),
];

export const casos = {
  demo: ["Demo", demo],
  peor: ["Peor caso", peor],
  uno: ["Uno", [demo[2]]],
  vendidos: ["Todos vendidos", demo.map((l) => ({ ...l, vendido: true }))],
  vacio: ["Vacío", []],
};
