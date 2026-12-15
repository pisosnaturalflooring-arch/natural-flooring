import Image from "next/image";
import { CONDICIONES, MOTIVO } from "./lotes.mjs";
import Guirnalda from "./Guirnalda";
import s from "./LotesNavidenos.module.css";

/** /lotes-navidenos: el piso envuelto queda fijo de fondo y las etiquetas de los lotes cuelgan encima desde la primera pantalla. */
export default function LotesNavidenos({ lotes }) {
  return (
    <section className={s.seccion} aria-labelledby="titulo">
      <div className={s.fondo} aria-hidden="true">
        <Image src="/images/productos/spc-gris-cemento-2.jpg" alt="" fill sizes="100vw" quality={85} priority />
        <span className={s.vertical} />
      </div>
      <div className={s.contenido}>
        <header>
          <div>
            <h1 id="titulo">Lotes navideños</h1>
            <p>{MOTIVO}</p>
          </div>
          <p className={s.condiciones}>{CONDICIONES}</p>
        </header>
        <Guirnalda lotes={lotes} barra={s.barra} />
      </div>
    </section>
  );
}
