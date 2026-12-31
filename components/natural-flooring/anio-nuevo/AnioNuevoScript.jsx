"use client";

import { useEffect, useRef } from "react";
import { ANIO_NUEVO_SCRIPT, esAnioNuevo } from "./anioNuevo.mjs";

/** Marca el contenedor con `data-anio-nuevo` antes de la primera pintura. Los scripts en línea no corren cuando
    React arma la página en el navegador (por ejemplo, un link viejo que redirige a la home): ahí lo marca el efecto. */
export default function AnioNuevoScript() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.parentElement.toggleAttribute("data-anio-nuevo", esAnioNuevo());
  }, []);
  return <script ref={ref} dangerouslySetInnerHTML={{ __html: ANIO_NUEVO_SCRIPT }} />;
}
