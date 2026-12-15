import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { lotes, m2, plata, porMetro, whatsapp, whatsappFotos } from "../lotes/lotes.mjs";

const publico = fileURLToPath(new URL("../../../public", import.meta.url));

describe("lotes navideños", () => {
  it("son los 14 lotes del docx del local (sin el Gris cemento de 8 m²), con 301 m² y $ 5.626.900 en total", () => {
    assert.equal(lotes.length, 14);
    assert.equal(lotes.reduce((suma, l) => suma + l.metros, 0), 301);
    assert.equal(lotes.reduce((suma, l) => suma + l.precio, 0), 5626900);
  });

  it("cada lote tiene un id único, y si tiene foto, el archivo existe", () => {
    assert.equal(new Set(lotes.map((l) => l.id)).size, lotes.length);
    for (const l of lotes.filter((l) => l.foto)) assert.ok(existsSync(publico + l.foto), `${l.material} ${l.nombre}: falta ${l.foto}`);
  });

  it("no quedan fotos de banco de imágenes: solo catálogo del local o fotos de obra", () => {
    for (const l of lotes.filter((l) => l.foto)) assert.ok(!l.foto.includes("ilustrativa"), `${l.material} ${l.nombre}`);
  });

  it("formatea precios y metros como en Argentina", () => {
    assert.equal(plata(773500), "$\u00a0773.500"); // espacio duro: el "$" no queda solo en una línea
    assert.equal(m2(45.5), "45,5 m²");
    assert.equal(m2(0.75), "0,75 m²"); // sin redondear: el precio por m² tiene que cerrar con lo que se ve
    assert.equal(porMetro({ precio: 99000, metros: 5.3 }), 18679);
  });

  it("el mensaje de WhatsApp nombra el lote, los metros y el precio", () => {
    const url = new URL(whatsapp({ material: "SPC", nombre: "Honey Oak", metros: 4.5, precio: 112500 }));
    assert.equal(url.searchParams.get("phone"), "5491157377469");
    assert.match(url.searchParams.get("text"), /lote navideño de SPC Honey Oak, 4,5 m² a \$\s112\.500/);
  });
  it("el pedido de fotos nombra el lote puntual", () => {
    const texto = decodeURIComponent(whatsappFotos(lotes.find((l) => l.nombre === "Nogal")).split("text=")[1]);
    assert.equal(texto, "Hola! ¿Me pueden mandar fotos del lote navideño de SPC Nogal, 17 m²?");
  });
});
