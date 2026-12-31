import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ANIO_NUEVO_HASTA, ANIO_NUEVO_SCRIPT, esAnioNuevo } from "../anio-nuevo/anioNuevo.mjs";

describe("portada de Año Nuevo", () => {
  it("se ve hasta el 31/1 a las 23:59 de Argentina y se apaga el 1/2 a las 00:00", () => {
    assert.equal(esAnioNuevo(Date.parse("2026-12-31T12:00:00-03:00")), true);
    assert.equal(esAnioNuevo(Date.parse("2027-01-31T23:59:59-03:00")), true);
    assert.equal(esAnioNuevo(Date.parse("2027-02-01T00:00:00-03:00")), false);
  });

  it("el script del navegador usa la misma fecha", () => {
    assert.ok(ANIO_NUEVO_SCRIPT.includes(String(ANIO_NUEVO_HASTA)));
  });
});
