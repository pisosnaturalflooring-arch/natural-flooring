"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import ConsultButton from "../sections/ConsultButton";
import styles from "./LineViewer.module.css";

/** Miniatura de un color/especie con foto. */
function SwatchFace({ photo }) {
  const contain = photo.fit === "contain";
  return (
    <span className={contain ? styles.swatchPhotoPackshot : styles.swatchPhoto}>
      <Image src={photo.src} alt="" fill sizes="88px" className={contain ? styles.imageContain : styles.image} />
    </span>
  );
}

const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * Selector de la línea: miniaturas para los que tienen foto y, abajo, una línea
 * de texto con los que no ("También hay Paraíso, a medida"), nunca un recuadro
 * vacío en lugar de la foto. Con `onSelect` cambia el panel sin salir de la
 * página (detalle del tipo); sin `onSelect` cada opción es un link a su ficha.
 */
export function Swatches({ products, activeSlug, onSelect, label }) {
  const renderOption = (product, className, activeClassName, content) => {
    const active = product.slug === activeSlug;
    const currentClass = active ? activeClassName : className;
    return onSelect ? (
      <button
        key={product.id}
        type="button"
        aria-pressed={active}
        className={currentClass}
        onClick={() => onSelect(product.slug)}
      >
        {content}
      </button>
    ) : (
      <a key={product.id} href={product.detailHref} className={currentClass} aria-current={active ? "page" : undefined}>
        {content}
      </a>
    );
  };

  const withPhoto = products.filter((product) => product.photo);
  const withoutPhoto = products.filter((product) => !product.photo);
  const separator = (index) => {
    if (index === 0) return "";
    return index === withoutPhoto.length - 1 ? " y " : ", ";
  };

  return (
    <div className={styles.selector} role="group" aria-label={label}>
      {withPhoto.length ? (
        <div className={styles.swatches}>
          {withPhoto.map((product) =>
            renderOption(
              product,
              styles.swatch,
              styles.swatchActive,
              <>
                <SwatchFace photo={product.photo} />
                <span className={styles.swatchName}>{product.name}</span>
              </>
            )
          )}
        </div>
      ) : null}
      {withoutPhoto.length ? (
        <p className={withPhoto.length ? styles.names : styles.namesMain}>
          {withPhoto.length ? "También hay " : null}
          {withoutPhoto.map((product, index) => (
            <Fragment key={product.id}>
              {separator(index)}
              {renderOption(product, styles.name, styles.nameActive, product.name)}
            </Fragment>
          ))}
          {withPhoto.length && withoutPhoto.length === 1 && withoutPhoto[0].detail
            ? `, ${lowerFirst(withoutPhoto[0].detail)}`
            : null}
        </p>
      ) : null}
    </div>
  );
}

/** Ficha de datos (código, espesor, caja…). */
export function Facts({ facts }) {
  if (!facts?.length) return null;
  return (
    <dl className={styles.facts}>
      {facts.map(([label, value]) => (
        <div key={label} className={styles.factRow}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * La línea de un tipo dentro de su detalle: un panel con el elegido (foto y
 * datos) y abajo el selector, para recorrer los colores sin abrir cada uno.
 */
export default function LineViewer({ products, label }) {
  const [activeSlug, setActiveSlug] = useState(products[0].slug);
  const product = products.find((item) => item.slug === activeSlug) ?? products[0];

  return (
    <div className={styles.viewer}>
      <div className={styles.panel} key={product.id}>
        <div className={styles.panelMedia}>
          {product.photo ? (
            <span className={product.photo.fit === "contain" ? styles.panelPhotoPackshot : styles.panelPhoto}>
              <Image
                src={product.photo.src}
                alt={product.photo.alt}
                fill
                sizes="(max-width: 899px) 100vw, 420px"
                className={product.photo.fit === "contain" ? styles.imageContain : styles.image}
              />
            </span>
          ) : (
            <span className={styles.panelNoPhoto}>
              <span className={styles.panelNoPhotoName}>{product.name}</span>
              <span className={styles.panelNoPhotoNote}>Pedinos una muestra o vení a verlo al showroom</span>
            </span>
          )}
        </div>
        <div className={styles.panelText}>
          <h3 className={styles.panelName}>{product.name}</h3>
          {product.about ? <p className={styles.panelAbout}>{product.about}</p> : null}
          <Facts facts={product.facts} />
          <div className={styles.panelActions}>
            <ConsultButton href={product.href}>Consultar por {product.name.toLowerCase()}</ConsultButton>
            <a href={product.detailHref} className={styles.panelLink}>
              Ver ficha <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <Swatches products={products} activeSlug={activeSlug} onSelect={setActiveSlug} label={label} />
    </div>
  );
}
