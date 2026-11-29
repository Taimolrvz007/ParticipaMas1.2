import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { Reporte } from "../../types/reporte";
import styles from "./TarjetasResumen.module.css";

interface Props {
  reportes: Reporte[] | undefined;
  cargando: boolean;
}

export function TarjetasResumen({ reportes, cargando }: Props) {
  const lista = reportes ?? [];
  const valor = (n: number) => (cargando ? "–" : n);

  return (
    <section className={styles.tarjetas}>
      <Link to="/reportes/nuevo" className={`${styles.tarjeta} ${styles.accion}`}>
        <Plus size={22} />
        <span className={styles.accionTitulo}>Nuevo reporte</span>
        <span className={styles.accionTexto}>
          Cuéntanos qué pasa en tu comunidad
        </span>
      </Link>

      <div className={styles.tarjeta}>
        <span className={styles.numero}>{valor(lista.length)}</span>
        <span className={styles.etiqueta}>Mis reportes</span>
      </div>
      <div className={styles.tarjeta}>
        <span className={styles.numero}>
          {valor(lista.filter((r) => r.estado === "EN_PROCESO").length)}
        </span>
        <span className={styles.etiqueta}>En proceso</span>
      </div>
      <div className={styles.tarjeta}>
        <span className={styles.numero}>
          {valor(lista.filter((r) => r.estado === "RESUELTO").length)}
        </span>
        <span className={styles.etiqueta}>Resueltos</span>
      </div>
    </section>
  );
}