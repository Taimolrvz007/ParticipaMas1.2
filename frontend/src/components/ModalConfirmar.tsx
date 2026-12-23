import type { ReactNode } from "react";
import { Modal } from "./Modal";
import styles from "./reportes/FormularioReporte.module.css";

interface Props {
  titulo: string;
  children: ReactNode;
  textoConfirmar: string;
  textoPendiente: string;
  pendiente: boolean;
  error: string;
  onConfirmar: () => void;
  onCerrar: () => void;
}

export function ModalConfirmar({
  titulo,
  children,
  textoConfirmar,
  textoPendiente,
  pendiente,
  error,
  onConfirmar,
  onCerrar,
}: Props) {
  return (
    <Modal titulo={titulo} onCerrar={onCerrar} ancho={440}>
      <p className={styles.texto}>{children}</p>
      {error && <p className={styles.errorGeneral}>{error}</p>}
      <div className={styles.acciones}>
        <button type="button" className={styles.botonClaro} onClick={onCerrar}>
          Cancelar
        </button>
        <button
          type="button"
          className={styles.botonPeligro}
          onClick={onConfirmar}
          disabled={pendiente}
        >
          {pendiente ? textoPendiente : textoConfirmar}
        </button>
      </div>
    </Modal>
  );
}