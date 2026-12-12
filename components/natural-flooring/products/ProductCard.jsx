import Image from "next/image";
import ConsultButton from "../sections/ConsultButton";
import styles from "./ProductsCatalog.module.css";

function Linked({ href, className, children }) {
  return (
    <a href={href} className={className ?? styles.cardLink}>
      {children}
    </a>
  );
}

/**
 * `showUnit`: con un tipo elegido no se repite en cada ficha, ya lo dice el título.
 */
export function ProductCard({ product, showUnit = true, eager = false }) {
  // Sin foto propia todavía: ficha de texto, sin un recuadro vacío ni el nombre repetido.
  if (!product.photo) {
    return (
      <article className={styles.cardText}>
        <h3 className={styles.cardTextName}>
          <Linked href={product.detailHref}>{product.name}</Linked>
        </h3>
        {showUnit ? <p className={styles.cardUnit}>{product.unit}</p> : null}
        {product.detail ? <p className={styles.cardDetail}>{product.detail}</p> : null}
        <div className={styles.cardAction}>
          <ConsultButton href={product.href} size="small">
            Consultar
          </ConsultButton>
        </div>
      </article>
    );
  }

  return (
    <article className={styles.card}>
      <Linked href={product.detailHref} className={product.photo.fit === "contain" ? styles.cardPhotoPackshot : styles.cardPhoto}>
        <Image
          src={product.photo.src}
          alt={product.photo.alt}
          fill
          sizes="(max-width: 599px) 50vw, (max-width: 1099px) 33vw, 280px"
          preload={eager}
          loading={eager ? "eager" : "lazy"}
          className={product.photo.fit === "contain" ? styles.imageContain : styles.image}
        />
      </Linked>
      <h3 className={styles.cardName}>
        <Linked href={product.detailHref}>{product.name}</Linked>
      </h3>
      {showUnit ? <p className={styles.cardUnit}>{product.unit}</p> : null}
      {product.detail ? <p className={styles.cardDetail}>{product.detail}</p> : null}
      <div className={styles.cardAction}>
        <ConsultButton href={product.href} size="small">
          Consultar
        </ConsultButton>
      </div>
    </article>
  );
}

/** `eagerCount`: cuántas fichas de arriba cargan sin esperar (son la imagen principal de la página). */
export function ProductGrid({ products, showUnit = true, eagerCount = 0 }) {
  return (
    <div className={styles.grid}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          showUnit={showUnit}
          eager={index < eagerCount}
        />
      ))}
    </div>
  );
}
