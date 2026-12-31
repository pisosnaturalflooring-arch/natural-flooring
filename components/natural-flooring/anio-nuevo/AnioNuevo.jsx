import AnioNuevoScript from "./AnioNuevoScript";
import s from "./AnioNuevo.module.css";

/*
 * Año Nuevo (hasta el 31/1/2027): guirnalda de estrellas en todas las páginas y, en la portada, el saludo,
 * los fuegos (Fuegos.jsx) y otro título. Las páginas son estáticas: el script marca el contenedor con
 * `data-anio-nuevo` antes de la primera pintura y el CSS muestra todo. Sin el atributo (desde el 1/2, o sin JS) no se ve nada.
 */
export const seccion = s.seccion;

/** Texto según la fecha: los dos van en el HTML y se ve uno. */
export function Alterna({ siempre, anioNuevo }) {
  return <><span className={s.siempre}>{siempre}</span><span className={s.festivo}>{anioNuevo}</span></>;
}

const punto = (radio, grados) => {
  const a = ((grados - 90) * Math.PI) / 180;
  return `${(Math.cos(a) * radio).toFixed(2)} ${(Math.sin(a) * radio).toFixed(2)}`;
};
// Estrella de cinco puntas en papel plegado: cada punta tiene una cara a la luz y otra en sombra.
const CARAS = [0, 72, 144, 216, 288].flatMap((g) => [
  [`M0 0L${punto(10, g)}L${punto(4.4, g - 36)}Z`, g === 144 ? "#d9ab4e" : "#f8dc95"],
  [`M0 0L${punto(10, g)}L${punto(4.4, g + 36)}Z`, g === 216 ? "#cf9d40" : "#b57f2a"],
]);
// Un tramo de 720 px que se repite: [x, largo del hilo, radio]. Los radios chicos son bolitas.
const TRAMO = 720;
const COLGANTES = [
  [22, 34, 8], [62, 66, 13], [98, 22, 3], [134, 46, 9], [176, 82, 15], [214, 30, 3.5], [250, 54, 10], [292, 24, 7],
  [330, 70, 12], [368, 40, 3], [408, 58, 9], [448, 28, 8], [488, 78, 14], [526, 44, 3.5], [566, 26, 7], [604, 62, 11], [644, 36, 3], [684, 50, 10],
];

/** Estrellas doradas colgadas del menú, de lado a lado. */
export function Guirnalda() {
  return (
    <div className={s.guirnalda} aria-hidden="true">
      <svg width="100%" height="116">
        <defs>
          <g id="an-estrella">{CARAS.map(([d, color]) => <path key={d} d={d} fill={color} stroke={color} strokeWidth="0.15" />)}</g>
          <pattern id="an-tramo" width={TRAMO} height="116" patternUnits="userSpaceOnUse">
            {COLGANTES.map(([x, largo, r], i) => (
              <g key={x}>
                <path d={`M${x} 0V${largo}`} stroke="#c29a52" strokeWidth="1" />
                {r < 5
                  ? <circle cx={x} cy={largo} r={r} fill="#dcae55" />
                  : <use href="#an-estrella" transform={`translate(${x} ${largo + r * 0.8}) rotate(${((i * 7) % 5) * 5 - 10}) scale(${r / 10})`} />}
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="116" fill="url(#an-tramo)" />
      </svg>
    </div>
  );
}

/** El saludo: una línea chica arriba del título. La estrella es la de la guirnalda. */
export function Saludo() {
  return (
    <p className={s.saludo}>
      <svg viewBox="-10 -10 20 20" aria-hidden="true"><use href="#an-estrella" /></svg>
      Bienvenido 2027
    </p>
  );
}

/** La guirnalda en las páginas sin portada: cuelga debajo del menú, se va con el scroll y corre un poco el
    contenido para no tapar los títulos. Lleva su propio script de fecha. */
export function GuirnaldaPagina() {
  return (
    <div className={s.pagina} suppressHydrationWarning>
      <AnioNuevoScript />
      <Guirnalda />
    </div>
  );
}
