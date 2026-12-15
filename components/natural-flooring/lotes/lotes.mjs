// Lotes navideños: lo que el local liquida por la remodelación.
// Fuente: "Oferta de Navidad por lotes.docx" (10 dic. 2026). El precio por m² sale de dividir.
// Fotos: muestras de los catálogos del local (MDF y PVC, dic. 2026) o fotos de obra. `encuadre` acerca la foto para que se vea piso y no pared.
// Los lotes sin `foto` muestran la textura de tablas: Roble y Cedrus MDF no están en los catálogos; falta que el local mande la foto.
// Cuando se venda uno, se marca así y pasa al final con el sello: { ...lote("MDF", "Okume", 23, 389000, "/images/productos/lotes/catalogo-mdf-okume.jpg"),
const lote = (material, nombre, metros, precio, foto, encuadre) => ({ id: `${material}-${nombre}-${metros}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"), material, nombre, metros, precio, foto, encuadre });

export const lotes = [
  lote("MDF", "Falcon", 26, 520000, "/images/productos/lotes/catalogo-mdf-falcon.jpg"), // el "Crema 8 mm" del docx: es el "Piso Falcon" del catálogo MDF
  lote("MDF", "Roble", 16, 320000),
  lote("MDF", "Roble blanco", 45.5, 773500, "/images/productos/ml/mdf-roble-blanco.jpg"), // es el "Roble Claro" del catálogo MDF
  lote("MDF", "Okume", 23, 389000, "/images/productos/lotes/catalogo-mdf-okume.jpg"),
  lote("MDF", "Roble veteado", 34, 578000, "/images/productos/lotes/catalogo-mdf-roble-veteado.jpg"),
  lote("MDF", "Fresno", 34, 578000, "/images/productos/ml/mdf-fresno.jpg"),
  lote("MDF", "Parquet", 24.7, 456900, "/images/productos/lotes/catalogo-mdf-parquet.jpg"),
  lote("MDF", "Cedrus", 8, 80000),
  lote("SPC", "Guatambú", 5.3, 99000, "/images/productos/lotes/catalogo-spc-guatambu.jpg"), // ficha "Piso Guatambú 5mm" del local
  lote("SPC", "Gris cemento", 24, 589000, "/images/productos/lotes/catalogo-spc-gris-cemento.jpg"), // ValviGreen 062. El lote de 8 m² se sacó de la oferta (dic. 2026)
  lote("SPC", "Honey Oak", 4.5, 112500, "/images/productos/lotes/catalogo-spc-honey-oak.jpg"),
  lote("SPC", "Cedrus", 8, 179000, "/images/productos/lotes/catalogo-spc-cedrus.jpg"), // "Cedurs" en el catálogo PVC
  lote("SPC", "Nogal", 17, 153000, "/images/productos/lotes/catalogo-spc-nogal.jpg"), // ficha "Piso spc 4mm Nogal" del local
  lote("SPC", "Roble europeo tabla ancha", 31, 799000, "/images/productos/spc-roble-europeo.jpg"), // coincide con "Roble Europeo" del catálogo PVC
];



export const CONDICIONES = "Cada lote se vende completo, en efectivo y abonando en el local, hasta agotar stock.";
export const MOTIVO = "Remodelamos el local y esto no se muda: lo liquidamos por lote.";

const entero = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
// Los metros con hasta 2 decimales, como los anota el local: redondear a 1 dejaba el precio por m² sin cerrar.
const decimal = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 });
// Espacio duro entre "$" y el número: en una etiqueta angosta no se separan en dos líneas.
export const plata = (n) => `$\u00a0${entero.format(n)}`;
export const m2 = (n) => `${decimal.format(n)} m²`;
export const porMetro = (l) => Math.round(l.precio / l.metros);

export const whatsapp = (l) =>
  "https://api.whatsapp.com/send?phone=5491157377469&text=" +
  encodeURIComponent(`Hola! Me interesa el lote navideño de ${l.material} ${l.nombre}, ${m2(l.metros)} a ${plata(l.precio)}. ¿Sigue disponible?`);

/** Para los lotes sin foto: pide fotos de ese lote puntual. */
export const whatsappFotos = (l) =>
  "https://api.whatsapp.com/send?phone=5491157377469&text=" +
  encodeURIComponent(`Hola! ¿Me pueden mandar fotos del lote navideño de ${l.material} ${l.nombre}, ${m2(l.metros)}?`);
