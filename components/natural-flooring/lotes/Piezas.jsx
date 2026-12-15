import Image from "next/image";
import { cx, ExternalLink, WhatsAppIcon } from "../sections/shared";
import { m2, whatsapp, whatsappFotos } from "./lotes.mjs";
import s from "./Piezas.module.css";

export function Contactar({ lote, className }) {
  if (lote.vendido) return <span className={cx(s.vendido, className)}>Lote vendido</span>;
  return (
    <ExternalLink href={whatsapp(lote)} className={cx(s.boton, className)} ariaLabel={`Contactar por WhatsApp por el lote de ${lote.material} ${lote.nombre}, ${m2(lote.metros)}`}>
      <WhatsAppIcon />Contactar por WhatsApp
    </ExternalLink>
  );
}

/** Foto del lote; si el lote se vendió lleva el sello. Sin foto, las juntas de tablas y un pedido de fotos por WhatsApp. */
export function Foto({ lote, sizes, className }) {
  return (
    <div className={cx(s.foto, lote.vendido && s.apagada, className)}>
      {lote.foto
        ? <Image src={lote.foto} alt={`Piso ${lote.material} ${lote.nombre}`} fill sizes={sizes} style={lote.encuadre} />
        : (
          <span className={s.sinFoto}>
            {!lote.vendido && (
              <ExternalLink href={whatsappFotos(lote)} className={s.pedirFotos} ariaLabel={`Pedir fotos por WhatsApp del lote de ${lote.material} ${lote.nombre}, ${m2(lote.metros)}`}>
                <WhatsAppIcon />Pedinos fotos
              </ExternalLink>
            )}
          </span>
        )}
      {lote.vendido && <span className={s.sello}>Vendido</span>}
    </div>
  );
}

/** Moño estrella de cinta satinada, como el de los paquetes. Centrado en (0, 0), que va sobre el cruce de cintas. */
/* Moño estrella: pocos lazos anchos en punta y, en el centro, lazos enrulados que muestran la boca de la cinta.
   Giro, largo y ancho varían un poco (números fijos, no al azar, así se dibuja igual en el servidor y en el navegador). */
const PUNTAS = [
  // [giro, largo, ancho] — capa de abajo
  [8, 57, 36], [60, 52, 33], [112, 58, 37], [163, 50, 31], [214, 57, 36], [265, 51, 32], [314, 56, 35],
  // capa del medio
  [34, 42, 30], [92, 38, 27], [148, 43, 30], [203, 37, 26], [276, 41, 29], [336, 38, 27],
];
const RULOS = [[25, 27, 22], [145, 25, 20], [262, 26, 21]];

/** Moño estrella de cinta metalizada, como el de los paquetes. Centrado en (0, 0), que va sobre el cruce de cintas. */
/** `prefijo` separa los ids de los degradés cuando hay más de un moño en la página: si el primero queda oculto
    (por ejemplo, en el menú del celular cerrado), los demás no se quedan sin color. */
export function MonoEstrella({ className, prefijo = "mono" }) {
  return (
    <svg className={className} viewBox="-62 -62 124 124" aria-hidden="true">
      <defs>
        {/* Rojo metalizado: la cara con luz se aclara hacia el doblez; la otra cae a un carmín profundo. */}
        <linearGradient id={`${prefijo}-luz`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a5130d" /><stop offset="0.45" stopColor="#e3281c" /><stop offset="0.8" stopColor="#ff8a78" /><stop offset="1" stopColor="#f04a38" />
        </linearGradient>
        <linearGradient id={`${prefijo}-sombra`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e0362a" /><stop offset="0.3" stopColor="#b3150f" /><stop offset="1" stopColor="#6e0907" />
        </linearGradient>
        <linearGradient id={`${prefijo}-adentro`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5c0806" /><stop offset="0.6" stopColor="#8f0f0b" /><stop offset="1" stopColor="#c8241a" />
        </linearGradient>
        <linearGradient id={`${prefijo}-rulo`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9d120c" /><stop offset="0.5" stopColor="#e8301f" /><stop offset="0.8" stopColor="#ff9d8c" /><stop offset="1" stopColor="#e3281c" />
        </linearGradient>
      </defs>
      {PUNTAS.map(([giro, largo, ancho], i) => {
        const a = ancho / 2;
        const ancha = -largo * 0.45; // donde el lazo es más ancho
        return (
          <g key={i} transform={`rotate(${giro})`} style={{ filter: "drop-shadow(0 1.5px 1.5px rgba(50, 5, 3, 0.55))" }}>
            {/* Lazo doblado en punta: cara izquierda con luz, cara derecha en sombra, unidas por el pliegue. */}
            <path d={`M-3 0L${-a} ${ancha}Q${-a * 0.75} ${-largo * 0.78} 0 ${-largo}L${a * 0.1} ${ancha * 0.95}Z`} fill={`url(#${prefijo}-luz)`} />
            <path d={`M3 0L${a} ${ancha}Q${a * 0.75} ${-largo * 0.78} 0 ${-largo}L${a * 0.1} ${ancha * 0.95}Z`} fill={`url(#${prefijo}-sombra)`} />
          </g>
        );
      })}
      {RULOS.map(([giro, largo, ancho], i) => {
        const a = ancho / 2;
        const gota = `M0 2C${-a * 1.2} ${-largo * 0.35} ${-a * 0.9} ${-largo} 0 ${-largo}C${a * 0.9} ${-largo} ${a * 1.2} ${-largo * 0.35} 0 2Z`;
        return (
          <g key={i} transform={`rotate(${giro})`} style={{ filter: "drop-shadow(0 2px 2px rgba(50, 5, 3, 0.55))" }}>
            {/* Lazo de cinta en forma de gota: la banda por fuera y, adentro, la cara interior de la cinta en sombra. */}
            <path d={gota} fill={`url(#${prefijo}-rulo)`} />
            <path d={gota} transform={`translate(0 ${-largo * 0.24}) scale(0.62)`} fill={`url(#${prefijo}-adentro)`} />
          </g>
        );
      })}
    </svg>
  );
}

/** Hilo de la etiqueta: un lazo cerrado que abraza la cinta (y = 0 a 28 es la cinta). La hebra izquierda cruza por
    delante, el lazo asoma apenas por arriba del borde y la derecha pasa por detrás (recortada sobre la cinta).
    Las dos bajan juntas al ojal (y = 72). */
export function Hilo({ className, id = "hilo" }) {
  return (
    <svg className={className} viewBox="0 -6 44 84" aria-hidden="true">
      <clipPath id={`${id}-atras`}><rect x="0" y="-6" width="44" height="6" /><rect x="0" y="28" width="44" height="50" /></clipPath>
      <path d="M22 -3Q25 -3 25 1L25 28C25 42 24 56 22 72" fill="none" stroke="#5e0705" strokeWidth="2" strokeLinecap="round" clipPath={`url(#${id}-atras)`} />
      <path d="M22 72C20 56 19 42 19 28L19 1Q19 -3 22 -3" fill="none" stroke="#7a0c08" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.6 22L18.6 4" fill="none" stroke="#e8705f" strokeWidth="0.6" strokeLinecap="round" opacity="0.35" />
      <circle cx="22" cy="72" r="2.4" fill="#5e0705" />
    </svg>
  );
}
