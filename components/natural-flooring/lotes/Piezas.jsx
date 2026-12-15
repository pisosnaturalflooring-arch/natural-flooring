import Image from "next/image";
import { cx, ExternalLink, WhatsAppIcon } from "../sections/shared";
import { m2, whatsapp } from "./lotes.mjs";
import s from "./Piezas.module.css";

export function Contactar({ lote, className }) {
  if (lote.vendido) return <span className={cx(s.vendido, className)}>Lote vendido</span>;
  return (
    <ExternalLink href={whatsapp(lote)} className={cx(s.boton, className)} ariaLabel={`Contactar por WhatsApp por el lote de ${lote.material} ${lote.nombre}, ${m2(lote.metros)}`}>
      <WhatsAppIcon />Contactar por WhatsApp
    </ExternalLink>
  );
}

/** Foto del lote; si el lote se vendió lleva el sello. */
export function Foto({ lote, sizes, className }) {
  return (
    <div className={cx(s.foto, lote.vendido && s.apagada, className)}>
      {lote.foto
        ? <Image src={lote.foto} alt={`Piso ${lote.material} ${lote.nombre}`} fill sizes={sizes} style={lote.encuadre} />
        : <span className={s.sinFoto} />}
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
export function MonoEstrella({ className }) {
  return (
    <svg className={className} viewBox="-62 -62 124 124" aria-hidden="true">
      <defs>
        {/* Rojo metalizado: la cara con luz se aclara hacia el doblez; la otra cae a un carmín profundo. */}
        <linearGradient id="mono-luz" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a5130d" /><stop offset="0.45" stopColor="#e3281c" /><stop offset="0.8" stopColor="#ff8a78" /><stop offset="1" stopColor="#f04a38" />
        </linearGradient>
        <linearGradient id="mono-sombra" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e0362a" /><stop offset="0.3" stopColor="#b3150f" /><stop offset="1" stopColor="#6e0907" />
        </linearGradient>
        <linearGradient id="mono-adentro" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5c0806" /><stop offset="0.6" stopColor="#8f0f0b" /><stop offset="1" stopColor="#c8241a" />
        </linearGradient>
        <linearGradient id="mono-rulo" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9d120c" /><stop offset="0.5" stopColor="#e8301f" /><stop offset="0.8" stopColor="#ff9d8c" /><stop offset="1" stopColor="#e3281c" />
        </linearGradient>
      </defs>
      {PUNTAS.map(([giro, largo, ancho], i) => {
        const a = ancho / 2;
        const ancha = -largo * 0.45; // donde el lazo es más ancho
        return (
          <g key={i} transform={`rotate(${giro})`} style={{ filter: "drop-shadow(0 1.5px 1.5px rgba(50, 5, 3, 0.55))" }}>
            {/* Lazo doblado en punta: cara izquierda con luz, cara derecha en sombra, unidas por el pliegue. */}
            <path d={`M-3 0L${-a} ${ancha}Q${-a * 0.75} ${-largo * 0.78} 0 ${-largo}L${a * 0.1} ${ancha * 0.95}Z`} fill="url(#mono-luz)" />
            <path d={`M3 0L${a} ${ancha}Q${a * 0.75} ${-largo * 0.78} 0 ${-largo}L${a * 0.1} ${ancha * 0.95}Z`} fill="url(#mono-sombra)" />
          </g>
        );
      })}
      {RULOS.map(([giro, largo, ancho], i) => {
        const a = ancho / 2;
        const gota = `M0 2C${-a * 1.2} ${-largo * 0.35} ${-a * 0.9} ${-largo} 0 ${-largo}C${a * 0.9} ${-largo} ${a * 1.2} ${-largo * 0.35} 0 2Z`;
        return (
          <g key={i} transform={`rotate(${giro})`} style={{ filter: "drop-shadow(0 2px 2px rgba(50, 5, 3, 0.55))" }}>
            {/* Lazo de cinta en forma de gota: la banda por fuera y, adentro, la cara interior de la cinta en sombra. */}
            <path d={gota} fill="url(#mono-rulo)" />
            <path d={gota} transform={`translate(0 ${-largo * 0.24}) scale(0.62)`} fill="url(#mono-adentro)" />
          </g>
        );
      })}
    </svg>
  );
}

export function Hilo({ className }) {
  return (
    <svg className={className} viewBox="0 0 44 64" aria-hidden="true">
      <path d="M9 0C11 26 17 48 22 64M35 0C33 26 27 48 22 64" fill="none" stroke="#8c140d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="64" r="2.5" fill="#6e0907" />
    </svg>
  );
}
