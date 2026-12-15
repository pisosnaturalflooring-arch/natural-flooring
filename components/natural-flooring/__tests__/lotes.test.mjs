import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { lotes, m2, plata, porMetro, whatsapp } from "../lotes/lotes.mjs";

const publico = fileURLToPath(new URL("../../../public", import.meta.url));

describe("lotes navideños", () => {
  it("son los 15 lotes del docx del local, con 309 m² y $ 5.775.900 en total", () => {
    assert.equal(lotes.length, 15);
    assert.equal(lotes.reduce((suma, l) => suma + l.metros, 0), 309);
    assert.equal(lotes.reduce((suma, l) => suma + l.precio, 0), 5775900);
  });

  it("cada lote tiene un id único y una foto que existe", () => {
    assert.equal(new Set(lotes.map((l) => l.id)).size, lotes.length);
    for (const l of lotes) assert.ok(l.foto && existsSync(publico + l.foto), `${l.material} ${l.nombre}: falta ${l.foto}`);
  });

  it("solo las fotos que no son del lote real se marcan ilustrativas", () => {
    for (const l of lotes) assert.equal(Boolean(l.ilustrativa), l.foto.includes("/lotes/ilustrativa-"), `${l.material} ${l.nombre}`);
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
});
