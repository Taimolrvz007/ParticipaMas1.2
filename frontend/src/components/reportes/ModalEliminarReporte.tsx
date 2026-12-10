import { useState } from "react";
import { Modal } from "../Modal";
import { ErrorApi } from "../../lib/api";
import { useEliminarReporte } from "../../hooks/useGestionReportes";
import type { Reporte } from "../../types/reporte";
import styles from "./FormularioReporte.module.css";

interface Props {
  reporte: Reporte;
  onCerrar: () => void;
}

export function ModalEliminarReporte({ reporte, onCerrar }: Props) {
  const eliminar = useEliminarReporte();
  const [error, setError] = useState("");

  async function confirmar() {
    setError("");
    try {
      await eliminar.mutateAsync(reporte.id);
      onCerrar();
    } catch (e) {
      setError(
        e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
      );
    }
  }

  return (
    <Modal titulo="Eliminar reporte" onCerrar={onCerrar} ancho={440}>
      <p className={styles.texto}>
        ¿Seguro que quieres eliminar <strong>{reporte.titulo}</strong>? Esta
        acción no se puede deshacer
        {reporte.fotoUrl ? " y también se borrará su foto" : ""}.
      </p>

      {error && <p className={styles.errorGeneral}>{error}</p>}

      <div className={styles.acciones}>
        <button type="button" className={styles.botonClaro} onClick={onCerrar}>
          Cancelar
        </button>
        <button
          type="button"
          className={styles.botonPeligro}
          onClick={confirmar}
          disabled={eliminar.isPending}
        >
          {eliminar.isPending ? "Eliminando..." : "Eliminar"}
        </button>
      </div>
    </Modal>
  );
}