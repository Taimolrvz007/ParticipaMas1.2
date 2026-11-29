import { ETIQUETA_ESTADO } from "../../lib/reportes";
import type { EstadoReporte } from "../../types/reporte";
import styles from "./EtiquetaEstado.module.css";

export function EtiquetaEstado({ estado }: { estado: EstadoReporte }) {
  return (
    <span className={styles.pill} data-estado={estado}>
      {ETIQUETA_ESTADO[estado]}
    </span>
  );
}