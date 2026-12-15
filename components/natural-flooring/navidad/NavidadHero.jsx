import { MonoEstrella } from "../lotes/Piezas";
import { NaturalFlooringMark } from "../sections/BrandLogo";
import { azar } from "./azar.mjs";
import { NAVIDAD_SCRIPT } from "./navidad.mjs";
import s from "./NavidadHero.module.css";

/*
 * Navidad en la portada (hasta el 25/12). La home es estática: el script prende `data-navidad` en la sección antes
 * de la primera pintura y el CSS muestra lo navideño. Sin el atributo (desde el 26/12, o sin JS) queda la portada de siempre.
 *
 * - Entrada: la pantalla de carga es un paquete con papel de estampado de espiga, cinta y moño. Cuando la foto está
 *   lista, el moño se suelta y el papel se abre por la costura.
 * - Escena: guirnalda doble de lamparitas de vidrio que iluminan la foto y nieve en tres profundidades.
 */

export const seccion = s.seccion;
export const cargaNavidad = s.carga;

export function NavidadScript() {
  return <script dangerouslySetInnerHTML={{ __html: NAVIDAD_SCRIPT }} />;
}

/** Texto de la portada según la fecha: los dos van en el HTML y se ve uno. */
export function Alterna({ siempre, navidad }) {
  return <><span className={s.sin}>{siempre}</span><span className={s.con}>{navidad}</span></>;
}

export function Paquete() {
  const mitad = (lado) => (
    <div className={`${s.mitad} ${s[lado]}`}>
      <span className={s.cintaV} />
      <span className={s.cintaH} />
    </div>
  );
  return (
    <div className={s.paquete}>
      {mitad("izq")}
      {mitad("der")}
      <div className={s.monoCaja}>
        <MonoEstrella className={s.mono} prefijo="mono-paquete" />
        <span className={s.tarjeta}>
          <NaturalFlooringMark size={30} title="" />
          <span>Para vos,<br />De: Natural Flooring</span>
        </span>
      </div>
    </div>
  );
}

// Lamparitas C9 de vidrio: centro casi blanco, el color hacia el borde y un reflejo.
const COLORES = [["roja", "#ff4a36", "#a3140b"], ["ambar", "#ffb03b", "#b8620a"], ["verde", "#6fdc5a", "#21801c"], ["blanca", "#fff1c9", "#d39a3c"]];
const TRAMO = 300;
const VIDRIO = "M-8 14C-13 22-13 33-7 44C-3 51 3 51 7 44C13 33 13 22 8 14Z";

function Fila({ tramos, caida, escala, desfase, fila }) {
  const punto = (k) => {
    const y = (1 - k) ** 2 * 4 + 2 * (1 - k) * k * caida + k ** 2 * 4;
    const pendiente = (2 * (1 - k) * (caida - 4) - 2 * k * (caida - 4)) / TRAMO;
    return [TRAMO * k, y, (Math.atan(pendiente) * 180) / Math.PI];
  };
  const puntos = [0.17, 0.5, 0.83].map(punto);
  const cable = `M0 4Q${TRAMO / 2} ${caida * 2 - 4} ${TRAMO} 4`;
  return (
    <div className={s.fila} style={{ "--escala": escala, marginLeft: desfase }}>
      {Array.from({ length: tramos }, (_, n) => (
        <svg key={n} viewBox={`0 0 ${TRAMO} ${caida + 70}`} width={TRAMO} height={caida + 70}>
          <path d={cable} fill="none" stroke="#141b0f" strokeWidth="3" />
          <path d={cable} fill="none" stroke="#3a4a2c" strokeWidth="1" strokeDasharray="4 5" />
          {puntos.map(([x, y, giro], i) => {
            const k = n * 3 + i;
            const [color] = COLORES[(k + fila) % 4];
            return (
              // Titila una de cada cuatro; las demás quedan prendidas fijas.
              <g key={i} transform={`translate(${x} ${y}) rotate(${giro * 0.6})`} className={k % 4 === 1 ? s.titila : undefined} style={{ "--i": k }}>
                <circle className={s.halo} cx="0" cy="30" r="34" fill={`url(#nav-halo-${color})`} />
                <rect x="-6" y="0" width="12" height="15" rx="2" fill="url(#nav-rosca)" />
                <path d={VIDRIO} fill={`url(#nav-${color})`} />
                <ellipse cx="-4" cy="26" rx="2" ry="7" fill="#fff" opacity="0.55" />
                {/* Apagada: una capa oscura encima que se desvanece al prenderse (opacidad, sin filtros). */}
                <path className={s.apagado} d={VIDRIO} fill="#1a1f14" />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

function Guirnalda() {
  return (
    <div className={s.guirnalda} aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          {COLORES.map(([color, claro, oscuro]) => (
            <g key={color}>
              <radialGradient id={`nav-${color}`} cx="0.45" cy="0.4" r="0.7">
                <stop offset="0" stopColor="#fffbea" /><stop offset="0.35" stopColor={claro} /><stop offset="1" stopColor={oscuro} />
              </radialGradient>
              <radialGradient id={`nav-halo-${color}`}>
                <stop offset="0" stopColor={claro} stopOpacity="0.55" /><stop offset="1" stopColor={claro} stopOpacity="0" />
              </radialGradient>
            </g>
          ))}
          <linearGradient id="nav-rosca" x1="0" x2="1">
            <stop offset="0" stopColor="#1d2a15" /><stop offset="0.45" stopColor="#4d6338" /><stop offset="1" stopColor="#142010" />
          </linearGradient>
        </defs>
      </svg>
      <Fila tramos={9} caida={38} escala={0.62} desfase={-150} fila={1} />
      <Fila tramos={8} caida={64} escala={1} desfase={-40} fila={0} />
    </div>
  );
}

// Nieve en tres profundidades: [copos, tamaño mín., máx., segundos lenta, rápida, desenfoque].
const CAPAS = { lejos: [40, 1.5, 3, 16, 24, 0], medio: [22, 3, 5, 10, 15, 0], cerca: [9, 9, 15, 6, 9, 2.5] };

function Nieve({ capa, semilla }) {
  const r = azar(semilla);
  const [cantidad, min, max, lento, rapido, desenfoque] = CAPAS[capa];
  return (
    <div className={`${s.nieve} ${s[capa]}`} aria-hidden="true">
      {Array.from({ length: cantidad }, (_, i) => {
        const d = lento + (rapido - lento) * r();
        return (
          <span key={i} className={s.copo} style={{
            "--x": `${(r() * 100).toFixed(2)}%`, "--s": `${(min + (max - min) * r()).toFixed(1)}px`, "--d": `${d.toFixed(1)}s`,
            "--delay": `${(-r() * d).toFixed(1)}s`, "--deriva": `${Math.round((r() - 0.3) * 120)}px`, "--b": `${desenfoque}px`,
            "--o": (0.45 + r() * 0.45).toFixed(2), "--m": `${(2.5 + r() * 2.5).toFixed(1)}s`,
          }} />
        );
      })}
    </div>
  );
}

/** Lo que va detrás del texto: la luz de la guirnalda sobre la foto y la nieve lejana. */
export function NavidadDetras() {
  return (
    <div className={s.capa}>
      <span className={s.luz} aria-hidden="true" />
      <Nieve capa="lejos" semilla={7} />
      <Nieve capa="medio" semilla={19} />
    </div>
  );
}

/** Lo que va delante: la guirnalda, la etiqueta a los lotes colgada de ella y los copos cercanos, desenfocados. */
export function NavidadDelante({ lotes }) {
  return (
    <div className={s.capa}>
      <Guirnalda />
      <a href="/lotes-navidenos" className={s.etiqueta}>
        <span className={s.hilo} aria-hidden="true"><span className={s.nudo} /></span>
        <span className={s.papel}>
          <span className={s.titulo}>Lotes navideños</span>
          <span className={s.bajada}>{lotes} lotes de pisos MDF y SPC, hasta agotar stock.</span>
          <span className={s.ver}>Ver los lotes</span>
          <MonoEstrella className={s.monoEtiqueta} prefijo="mono-etiqueta" />
        </span>
      </a>
      <Nieve capa="cerca" semilla={31} />
    </div>
  );
}

/** La misma guirnalda en las otras páginas (productos y lotes): cuelga debajo del header y se va con el scroll.
    Ocupa alto para correr el contenido y no tapar los títulos.
    Lleva su propio script de fecha, así se apaga sola igual que la de la portada. */
export function GuirnaldaPagina() {
  return (
    <div className={s.pagina} suppressHydrationWarning>
      <NavidadScript />
      <Guirnalda />
    </div>
  );
}
