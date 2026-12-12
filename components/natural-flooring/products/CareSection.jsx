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
              <span className={styles.photo}>
                <Image src={product.photo.src} alt="" fill sizes="96px" className={styles.image} />
              </span>
            ) : null}
            <div className={styles.text}>
              <h3 className={styles.name}>{product.name}</h3>
              <p className={styles.detail}>{product.detail}</p>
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
