import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "../Modal";
import { ErrorApi } from "../../lib/api";
import {
  contrasenaEntidadSchema,
  type DatosContrasenaEntidad,
} from "../../lib/entidad.schema";
import { useRestablecerContrasena } from "../../hooks/useEntidades";
import type { Entidad } from "../../types/entidad";
import styles from "../reportes/FormularioReporte.module.css";

interface Props {
  entidad: Entidad;
  onCerrar: () => void;
}

export function ModalContrasenaEntidad({ entidad, onCerrar }: Props) {
  const restablecer = useRestablecerContrasena();
  const [errorGeneral, setErrorGeneral] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosContrasenaEntidad>({
    resolver: zodResolver(contrasenaEntidadSchema),
    defaultValues: { contrasena: "" },
  });

  async function guardar(datos: DatosContrasenaEntidad) {
    setErrorGeneral("");
    try {
      await restablecer.mutateAsync({ id: entidad.id, ...datos });
      onCerrar();
    } catch (e) {
      setErrorGeneral(
        e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
      );
    }
  }

  return (
    <Modal titulo="Restablecer contraseña" onCerrar={onCerrar} ancho={480}>
      <p className={styles.texto}>
        Define una contraseña nueva para <strong>{entidad.nombre}</strong>.
        Las sesiones que ya tenga abiertas seguirán activas hasta que venzan.
      </p>
      <form onSubmit={handleSubmit(guardar)} noValidate>
        <div className={styles.grupo}>
          <label htmlFor="nueva-contrasena">Contraseña nueva</label>
          <input
            id="nueva-contrasena"
            autoComplete="off"
            aria-invalid={!!errors.contrasena}
            {...register("contrasena")}
          />
          <span className={styles.opcional}>
            Anótala para dársela a la entidad: después no se puede volver a ver.
          </span>
          {errors.contrasena && (
            <p className={styles.error}>{errors.contrasena.message}</p>
          )}
        </div>

        {errorGeneral && <p className={styles.errorGeneral}>{errorGeneral}</p>}

        <div className={styles.acciones}>
          <button type="button" className={styles.botonClaro} onClick={onCerrar}>
            Cancelar
          </button>
          <button
            type="submit"
            className={styles.botonNegro}
            disabled={restablecer.isPending}
          >
            {restablecer.isPending ? "Guardando..." : "Restablecer"}
          </button>
        </div>
      </form>
    </Modal>
  );
}