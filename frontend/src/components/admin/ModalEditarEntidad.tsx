import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "../Modal";
import { ErrorApi } from "../../lib/api";
import {
  editarEntidadSchema,
  type DatosEditarEntidad,
} from "../../lib/entidad.schema";
import { useEditarEntidad } from "../../hooks/useEntidades";
import type { Entidad } from "../../types/entidad";
import styles from "../reportes/FormularioReporte.module.css";

interface Props {
  entidad: Entidad;
  onCerrar: () => void;
}

export function ModalEditarEntidad({ entidad, onCerrar }: Props) {
  const editar = useEditarEntidad();
  const [errorGeneral, setErrorGeneral] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<DatosEditarEntidad>({
    resolver: zodResolver(editarEntidadSchema),
    defaultValues: { nombre: entidad.nombre, correo: entidad.correo },
  });

  async function guardar(datos: DatosEditarEntidad) {
    setErrorGeneral("");
    try {
      await editar.mutateAsync({ id: entidad.id, datos });
      onCerrar();
    } catch (e) {
      if (e instanceof ErrorApi && e.estado === 409) {
        setError("correo", { message: e.message });
      } else if (e instanceof ErrorApi && e.errores?.length) {
        e.errores.forEach((x) =>
          setError(x.campo as keyof DatosEditarEntidad, { message: x.mensaje })
        );
      } else {
        setErrorGeneral(
          e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
        );
      }
    }
  }

  return (
    <Modal titulo="Editar entidad" onCerrar={onCerrar} ancho={480}>
      <form onSubmit={handleSubmit(guardar)} noValidate>
        <div className={styles.grupo}>
          <label htmlFor="editar-entidad-nombre">Nombre de la entidad</label>
          <input
            id="editar-entidad-nombre"
            aria-invalid={!!errors.nombre}
            {...register("nombre")}
          />
          {errors.nombre && <p className={styles.error}>{errors.nombre.message}</p>}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="editar-entidad-correo">Correo de acceso</label>
          <input
            id="editar-entidad-correo"
            type="email"
            autoComplete="off"
            aria-invalid={!!errors.correo}
            {...register("correo")}
          />
          <span className={styles.opcional}>
            Si lo cambias, la entidad deberá iniciar sesión con el correo nuevo.
          </span>
          {errors.correo && <p className={styles.error}>{errors.correo.message}</p>}
        </div>

        {errorGeneral && <p className={styles.errorGeneral}>{errorGeneral}</p>}

        <div className={styles.acciones}>
          <button type="button" className={styles.botonClaro} onClick={onCerrar}>
            Cancelar
          </button>
          <button
            type="submit"
            className={styles.botonNegro}
            disabled={editar.isPending}
          >
            {editar.isPending ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </Modal>
  );
}