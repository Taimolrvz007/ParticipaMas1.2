import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "../Modal";
import { ErrorApi } from "../../lib/api";
import {
  crearEntidadSchema,
  type DatosCrearEntidad,
} from "../../lib/entidad.schema";
import { useCrearEntidad } from "../../hooks/useEntidades";
import styles from "../reportes/FormularioReporte.module.css";

export function ModalCrearEntidad({ onCerrar }: { onCerrar: () => void }) {
  const crear = useCrearEntidad();
  const [errorGeneral, setErrorGeneral] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<DatosCrearEntidad>({
    resolver: zodResolver(crearEntidadSchema),
    defaultValues: { nombre: "", correo: "", contrasena: "" },
  });

  async function enviar(datos: DatosCrearEntidad) {
    setErrorGeneral("");
    try {
      await crear.mutateAsync(datos);
      onCerrar();
    } catch (e) {
      if (e instanceof ErrorApi && e.estado === 409) {
        setError("correo", { message: e.message });
      } else if (e instanceof ErrorApi && e.errores?.length) {
        e.errores.forEach((x) =>
          setError(x.campo as keyof DatosCrearEntidad, { message: x.mensaje })
        );
      } else {
        setErrorGeneral(
          e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
        );
      }
    }
  }

  return (
    <Modal titulo="Nueva entidad" onCerrar={onCerrar} ancho={480}>
      <form onSubmit={handleSubmit(enviar)} noValidate>
        <div className={styles.grupo}>
          <label htmlFor="entidad-nombre">Nombre de la entidad</label>
          <input
            id="entidad-nombre"
            placeholder="Ej: Secretaría de Infraestructura"
            aria-invalid={!!errors.nombre}
            {...register("nombre")}
          />
          {errors.nombre && <p className={styles.error}>{errors.nombre.message}</p>}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="entidad-correo">Correo de acceso</label>
          <input
            id="entidad-correo"
            type="email"
            autoComplete="off"
            aria-invalid={!!errors.correo}
            {...register("correo")}
          />
          {errors.correo && <p className={styles.error}>{errors.correo.message}</p>}
        </div>

        <div className={styles.grupo}>
          <label htmlFor="entidad-contrasena">Contraseña inicial</label>
          <input
            id="entidad-contrasena"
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
            disabled={crear.isPending}
          >
            {crear.isPending ? "Creando..." : "Crear entidad"}
          </button>
        </div>
      </form>
    </Modal>
  );
}