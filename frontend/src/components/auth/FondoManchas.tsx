import styles from "./FondoManchas.module.css";

export function FondoManchas() {
  return (
    <div className={styles.contenedor} aria-hidden="true">
      <span className={`${styles.mancha} ${styles.naranja}`} />
      <span className={`${styles.mancha} ${styles.azul}`} />
      <span className={`${styles.mancha} ${styles.turquesa}`} />
    </div>
  );
}