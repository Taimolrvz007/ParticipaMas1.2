import { useState } from "react";
import { KeyRound, Pencil, Plus, UserCheck, UserX } from "lucide-react";
import { useEntidades, useCambiarEstadoEntidad } from "../../hooks/useEntidades";
import { formatearFecha } from "../../lib/reportes";
import { ErrorApi } from "../../lib/api";
import { ModalConfirmar } from "../../components/ModalConfirmar";
import { ModalCrearEntidad } from "../../components/admin/ModalCrearEntidad";
import { ModalEditarEntidad } from "../../components/admin/ModalEditarEntidad";
import { ModalContrasenaEntidad } from "../../components/admin/ModalContrasenaEntidad";
import type { Entidad } from "../../types/entidad";
import styles from "./PanelAdmin.module.css";

type Ventana =
  | { tipo: "crear" }
  | { tipo: "editar"; entidad: Entidad }
  | { tipo: "contrasena"; entidad: Entidad }
  | { tipo: "desactivar"; entidad: Entidad };

export default function PanelAdmin() {
  const entidades = useEntidades();
  const estado = useCambiarEstadoEntidad();
  const [ventana, setVentana] = useState<Ventana | null>(null);
  const [errorEstado, setErrorEstado] = useState("");

  const cerrar = () => {
    setVentana(null);
    setErrorEstado("");
  };

  async function cambiarEstado(entidad: Entidad, activo: boolean) {
    setErrorEstado("");
    try {
      await estado.mutateAsync({ id: entidad.id, activo });
      setVentana(null);
    } catch (e) {
      setErrorEstado(
        e instanceof ErrorApi ? e.message : "No se pudo conectar con el servidor"
      );
    }
  }

  const lista = entidades.data ?? [];
  let mensaje = "";
  if (entidades.isPending) mensaje = "Cargando entidades...";
  else if (entidades.isError) mensaje = "No se pudieron cargar las entidades.";
  else if (lista.length === 0) {
    mensaje = "Aún no has creado entidades. Pulsa «Nueva entidad» para empezar.";
  }

  return (
    <>
      <header className={styles.encabezado}>
        <div>
          <h1>Entidades</h1>
          <p>Cuentas que pueden atender los reportes de la comunidad.</p>
        </div>
        <button
          type="button"
          className={styles.botonNegro}
          onClick={() => setVentana({ tipo: "crear" })}
        >
          <Plus size={16} /> Nueva entidad
        </button>
      </header>

      {errorEstado && !ventana && <p className={styles.error}>{errorEstado}</p>}

      <section className={styles.panel}>
        {mensaje ? (
          <p className={styles.vacio}>{mensaje}</p>
        ) : (
          <div className={styles.contenedorTabla}>
            <table className={styles.tabla}>
              <thead>
                <tr>
                  <th>Entidad</th>
                  <th>Estado</th>
                  <th>Creada</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <div className={styles.nombre}>{e.nombre}</div>
                      <div className={styles.sub}>{e.correo}</div>
                    </td>
                    <td>
                      <span
                        className={`${styles.pill} ${e.activo ? styles.activa : styles.inactiva}`}
                      >
                        {e.activo ? "Activa" : "Desactivada"}
                      </span>
                    </td>
                    <td>{formatearFecha(e.creadoEn)}</td>
                    <td>
                      <div className={styles.acciones}>
                        <button
                          type="button"
                          className={styles.accion}
                          onClick={() => setVentana({ tipo: "editar", entidad: e })}
                          aria-label="Editar entidad"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          className={styles.accion}
                          onClick={() =>
                            setVentana({ tipo: "contrasena", entidad: e })
                          }
                          aria-label="Restablecer contraseña"
                          title="Restablecer contraseña"
                        >
                          <KeyRound size={16} />
                        </button>
                        {e.activo ? (
                          <button
                            type="button"
                            className={`${styles.accion} ${styles.peligro}`}
                            onClick={() =>
                              setVentana({ tipo: "desactivar", entidad: e })
                            }
                            aria-label="Desactivar cuenta"
                            title="Desactivar cuenta"
                          >
                            <UserX size={16} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            className={styles.accion}
                            onClick={() => cambiarEstado(e, true)}
                            disabled={estado.isPending}
                            aria-label="Activar cuenta"
                            title="Activar cuenta"
                          >
                            <UserCheck size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {ventana?.tipo === "crear" && <ModalCrearEntidad onCerrar={cerrar} />}
      {ventana?.tipo === "editar" && (
        <ModalEditarEntidad
          key={ventana.entidad.id}
          entidad={ventana.entidad}
          onCerrar={cerrar}
        />
      )}
      {ventana?.tipo === "contrasena" && (
        <ModalContrasenaEntidad
          key={ventana.entidad.id}
          entidad={ventana.entidad}
          onCerrar={cerrar}
        />
      )}
      {ventana?.tipo === "desactivar" && (
        <ModalConfirmar
          titulo="Desactivar cuenta"
          textoConfirmar="Desactivar"
          textoPendiente="Desactivando..."
          pendiente={estado.isPending}
          error={errorEstado}
          onConfirmar={() => cambiarEstado(ventana.entidad, false)}
          onCerrar={cerrar}
        >
          ¿Desactivar la cuenta de <strong>{ventana.entidad.nombre}</strong>?
          Perderá el acceso de inmediato, incluso si tiene la sesión abierta.
          Puedes volver a activarla cuando quieras.
        </ModalConfirmar>
      )}
    </>
  );
}