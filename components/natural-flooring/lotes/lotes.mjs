// Lotes navideños: lo que el local liquida por la remodelación.
// Fuente: "Oferta de Navidad por lotes.docx" (10 dic. 2026). El precio por m² sale de dividir.
// `encuadre` acerca la foto para que se vea piso y no pared. Los lotes sin foto propia usan una ilustrativa (abajo).
// Cuando se venda uno, se marca así y pasa al final con el sello: { ...lote("MDF", "Okume", 23, 389000, …), vendido: true }
const lote = (material, nombre, metros, precio, foto, encuadre) => ({ id: `${material}-${nombre}-${metros}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"), material, nombre, metros, precio, foto, encuadre });

export const lotes = [
  lote("MDF", "Crema 8 mm", 26, 520000),
  lote("MDF", "Roble", 16, 320000),
  lote("MDF", "Roble blanco", 45.5, 773500, "/images/productos/ml/mdf-roble-blanco.jpg"),
  lote("MDF", "Okume", 23, 389000, "/images/productos/ml/mdf-okume.jpg", { objectPosition: "50% 100%", transform: "scale(2.3)", transformOrigin: "50% 100%" }), // la foto es un living: se acerca al piso, que ocupa el 40% de abajo
  lote("MDF", "Roble veteado", 34, 578000),
  lote("MDF", "Fresno", 34, 578000, "/images/productos/ml/mdf-fresno.jpg"),
  lote("MDF", "Parquet", 24.7, 456900),
  lote("MDF", "Cedrus", 8, 80000),
  lote("SPC", "Guatambú", 5.3, 99000),
  lote("SPC", "Gris cemento", 8, 149000, "/images/productos/spc-gris-cemento-2.jpg", { objectPosition: "50% 100%", transform: "scale(1.3)", transformOrigin: "50% 100%" }),
  lote("SPC", "Gris cemento", 24, 589000, "/images/productos/spc-gris-cemento.jpg", { objectPosition: "50% 100%", transform: "scale(1.65)", transformOrigin: "66% 100%" }),
  lote("SPC", "Honey Oak", 4.5, 112500, "/images/maderas/spc-honey-oak.jpg", { objectPosition: "50% 50%", transform: "scale(1.7)", transformOrigin: "54% 50%" }),
  lote("SPC", "Cedrus", 8, 179000),
  lote("SPC", "Nogal", 17, 153000),
  lote("SPC", "Roble europeo tabla ancha", 31, 799000, "/images/productos/spc-roble-europeo.jpg") // foto del catálogo SPC del cliente: confirmar que sea la misma tabla ancha,
];

// Sin foto del lote real: textura de madera de un tono parecido, de Unsplash (uso comercial libre). `ilustrativa` queda marcado para saber cuáles reemplazar cuando el local mande la foto real; en la página no se muestra.
const ILUSTRATIVAS = {
  "MDF Crema 8 mm": "/images/productos/lotes/ilustrativa-mdf-crema.jpg", "MDF Roble": "/images/productos/lotes/ilustrativa-mdf-roble.jpg", "MDF Roble veteado": "/images/productos/lotes/ilustrativa-mdf-roble-veteado.jpg", "MDF Parquet": "/images/productos/lotes/ilustrativa-mdf-parquet.jpg",
  "MDF Cedrus": "/images/productos/lotes/ilustrativa-cedrus.jpg", "SPC Cedrus": "/images/productos/lotes/ilustrativa-cedrus.jpg", "SPC Guatambú": "/images/productos/lotes/ilustrativa-spc-guatambu.jpg", "SPC Nogal": "/images/productos/lotes/ilustrativa-spc-nogal.jpg",
};
for (const l of lotes) {
  const archivo = !l.foto && ILUSTRATIVAS[`${l.material} ${l.nombre}`];
  if (archivo) Object.assign(l, { foto: archivo, ilustrativa: true });
}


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
