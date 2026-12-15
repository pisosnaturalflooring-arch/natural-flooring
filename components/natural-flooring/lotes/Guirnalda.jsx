"use client";

import { useState } from "react";
import { cx } from "../sections/shared";
import { m2, plata, porMetro } from "./lotes.mjs";
import { Contactar, Foto, Hilo, MonoEstrella } from "./Piezas";
import s from "./Guirnalda.module.css";

/** Cuando no queda nada para comprar: lo dice y manda al catálogo, para que el enlace compartido no quede en el vacío. */
function Agotado({ className }) {
  return (
    <p className={cx(s.agotadoAviso, className)}>
      Ya se vendieron todos los lotes. <a href="/productos">Mirá el catálogo completo →</a>
    </p>
  );
}

const ORDENES = {
  precio: ["Menor precio", (a, b) => a.precio - b.precio],
  metro: ["Menor precio por m²", (a, b) => porMetro(a) - porMetro(b)],
  metros: ["Más metros", (a, b) => b.metros - a.metros],
};

/** Filtro por material, orden y la guirnalda de etiquetas colgando de la cinta. */
export default function Guirnalda({ lotes, barra }) {
  const [material, setMaterial] = useState("Todos");
  const [orden, setOrden] = useState("precio");
  const [tocado, setTocado] = useState(false);
  // Los botones salen de los materiales que hay: si el local suma otro, aparece solo.
  const materiales = ["Todos", ...new Set(lotes.map((l) => l.material))];
  const todosVendidos = lotes.length > 0 && lotes.every((l) => l.vendido);
  const visibles = lotes
    .filter((l) => material === "Todos" || l.material === material)
    // Primero los que están a la venta con foto, después los que esperan foto y al final los vendidos.
    .sort((a, b) => Boolean(a.vendido) - Boolean(b.vendido) || !a.foto - !b.foto || ORDENES[orden][1](a, b));
  if (lotes.length === 0) return <Agotado className={barra} />;
  return (
    <>
      <div className={cx(s.controles, barra)}>
        <div className={s.material} role="group" aria-label="Filtrar por material">
          {materiales.map((m) => <button key={m} type="button" aria-pressed={m === material} onClick={() => { setMaterial(m); setTocado(true); }}>{m}</button>)}
        </div>
        <label className={s.orden}>Ordenar por
          <select value={orden} onChange={(e) => { setOrden(e.target.value); setTocado(true); }}>
            {Object.entries(ORDENES).map(([id, [nombre]]) => <option key={id} value={id}>{nombre}</option>)}
          </select>
        </label>
      </div>
      {todosVendidos && <Agotado className={barra} />}
      <div className={cx(s.tendal, !tocado && s.entrada)}>
        <MonoEstrella className={s.mono} />
        <ul>
          {visibles.map((l, i) => (
            <li key={l.id} className={cx(l.vendido && s.agotado)}>
              <div className={s.colgante} style={{ "--i": i }}>
                <Hilo className={s.hilo} id={`hilo-${l.id}`} />
                <div className={s.papel}>
                  <Foto lote={l} sizes="(max-width: 560px) 200px, 440px" className={s.foto} />
                  <h2>{l.nombre}</h2>
                  <p>{l.material} · <strong>{m2(l.metros)}</strong></p>
                  <p className={s.precio}>{plata(l.precio)}</p>
                  <p className={s.porMetro}>{plata(porMetro(l))} por m²</p>
                  <Contactar lote={l} className={s.accion} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
