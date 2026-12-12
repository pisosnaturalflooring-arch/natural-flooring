import Image from "next/image";
import ConsultButton from "../sections/ConsultButton";
import styles from "./CareSection.module.css";

/**
 * "Para que dure": los consejos en columnas y, abajo, los productos de
 * mantenimiento en filas (se ve completo con uno solo, como en SPC, o con cinco).
 */
export default function CareSection({ care }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Para que dure</h2>
      <dl className={styles.tips}>
        {care.tips.map(([title, text]) => (
          <div key={title} className={styles.tip}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <ul className={styles.products}>
        {care.products.map((product) => (
          <li key={product.id} className={styles.product}>
            {product.photo ? (
              // El link que se lee es el del nombre; el de la foto es el mismo destino.
              <a href={product.detailHref} className={styles.photo} tabIndex={-1} aria-hidden="true">
                <Image src={product.photo.src} alt="" fill sizes="96px" className={styles.image} />
              </a>
            ) : null}
            <div className={styles.text}>
              <h3 className={styles.name}>
                <a href={product.detailHref}>{product.name}</a>
              </h3>
              <p className={styles.detail}>{product.detail}</p>
              <a href={product.detailHref} className={styles.more} aria-label={`Ver ficha de ${product.name}`}>
                Ver ficha <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className={styles.action}>
              <ConsultButton href={product.href} size="small">
                Consultar
              </ConsultButton>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
