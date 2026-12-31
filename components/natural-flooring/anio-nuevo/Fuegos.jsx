"use client";

import { useEffect, useRef } from "react";
import { esAnioNuevo } from "./anioNuevo.mjs";
import { crearFuegos } from "./fuegos.mjs";
import s from "./AnioNuevo.module.css";

/** Los fuegos, sobre la foto y debajo del texto. Pasada la fecha no hace nada. */
export default function Fuegos() {
  const ref = useRef(null);
  useEffect(() => {
    if (!esAnioNuevo()) return undefined;
    const lienzo = ref.current;
    const seccion = lienzo.closest("section");
    return crearFuegos(lienzo, {
      quieto: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      puedeEmpezar: () => !seccion.hasAttribute("data-entrance") || seccion.hasAttribute("data-loader-gone"),
    }) ?? undefined;
  }, []);
  return <canvas ref={ref} className={s.fuegos} aria-hidden="true" />;
}
