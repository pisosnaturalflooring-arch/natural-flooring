import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { esNavidad, NAVIDAD_HASTA, NAVIDAD_SCRIPT } from "../navidad/navidad.mjs";

describe("decoración de Navidad", () => {
  it("se ve hasta el 25/12 a las 23:59 de Argentina y se apaga el 26 a las 00:00", () => {
    assert.equal(esNavidad(Date.parse("2026-12-15T12:00:00-03:00")), true);
    assert.equal(esNavidad(Date.parse("2026-12-25T23:59:59-03:00")), true);
    assert.equal(esNavidad(Date.parse("2026-12-26T00:00:00-03:00")), false);
  });

  it("el script del navegador usa la misma fecha", () => {
    assert.ok(NAVIDAD_SCRIPT.includes(String(NAVIDAD_HASTA)));
  });
});
