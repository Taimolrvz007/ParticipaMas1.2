import { useMemo, useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { Lock, Pencil, Search, Trash2 } from "lucide-react";
import type { EstadoReporte, Reporte } from "../../types/reporte";
import {
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  formatearFecha,
} from "../../lib/reportes";
import { urlFoto } from "../../lib/api";
import { EtiquetaEstado } from "./EtiquetaEstado";
import { ModalEditarReporte } from "../ModalEditarReporte";
import { ModalEliminarReporte } from "../../components/ModalEliminarReporte";
import styles from "./PanelReportes.module.css";

interface Props {
  mios: UseQueryResult<Reporte[]>;
  comunidad: UseQueryResult<Reporte[]>;
}

type Pestana = "mios" | "comunidad";

export function PanelReportes({ mios, comunidad }: Props) {
  const [pestana, setPestana] = useState<Pestana>("mios");
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoReporte | "TODOS">("TODOS");
  const [editando, setEditando] = useState<Reporte | null>(null);
  const [eliminando, setEliminando] = useState<Reporte | null>(null);

  const consulta = pestana === "mios" ? mios : comunidad;

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return (consulta.data ?? []).filter((r) => {
      const coincideEstado = estado === "TODOS" || r.estado === estado;
      const texto =
        `${r.titulo} ${r.direccion ?? ""} ${ETIQUETA_CATEGORIA[r.categoria]}`.toLowerCase();
      return coincideEstado && (q === "" || texto.includes(q));
    });
  }, [consulta.data, busqueda, estado]);

  let mensaje = "";
  if (consulta.isPending) mensaje = "Cargando reportes...";
  else if (consulta.isError) mensaje = "No se pudieron cargar los reportes.";
  else if (filtrados.length === 0) {
    mensaje =
      (consulta.data ?? []).length === 0 && pestana === "mios"
        ? "Aún no has creado reportes."
        : "No hay reportes que coincidan.";
  }

  return (
    <div>
      <div className={styles.cabecera}>
        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${pestana === "mios" ? styles.tabActiva : ""}`}
            onClick={() => setPestana("mios")}
          >
            Mis reportes
          </button>
          <button
            type="button"
            className={`${styles.tab} ${pestana === "comunidad" ? styles.tabActiva : ""}`}
            onClick={() => setPestana("comunidad")}
          >
            Comunidad
          </button>
        </div>

        <div className={styles.filtros}>
          <label className={styles.buscador}>
            <Search size={16} />
            <input
              type="search"
              placeholder="Buscar"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </label>
          <select
            className={styles.selector}
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoReporte | "TODOS")}
            aria-label="Filtrar por estado"
          >
            <option value="TODOS">Todos los estados</option>
            {(Object.keys(ETIQUETA_ESTADO) as EstadoReporte[]).map((e) => (
              <option key={e} value={e}>
                {ETIQUETA_ESTADO[e]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mensaje ? (
        <p className={styles.vacio}>{mensaje}</p>
      ) : (
        <div className={styles.contenedorTabla}>
          <table className={styles.tabla}>
            <thead>
              <tr>
                <th>Reporte</th>
                <th>Categoría</th>
                <th>Estado</th>
                {pestana === "comunidad" && <th>Autor</th>}
                <th>Fecha</th>
                {pestana === "mios" && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {filtrados.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className={styles.celdaReporte}>
                      {r.fotoUrl && (
                        <img
                          className={styles.miniatura}
                          src={urlFoto(r.fotoUrl)}
                          alt=""
                          loading="lazy"
                        />
                      )}
                      <div>
                        <div className={styles.titulo}>{r.titulo}</div>
                        {r.direccion && (
                          <div className={styles.sub}>{r.direccion}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>{ETIQUETA_CATEGORIA[r.categoria]}</td>
                  <td>
                    <EtiquetaEstado estado={r.estado} />
                  </td>
                  {pestana === "comunidad" && <td>{r.autor.nombre}</td>}
                  <td>{formatearFecha(r.creadoEn)}</td>
                  {pestana === "mios" && (
                    <td>
                      {r.estado === "PENDIENTE" ? (
                        <div className={styles.acciones}>
                          <button
                            type="button"
                            className={styles.accion}
                            onClick={() => setEditando(r)}
                            aria-label="Editar reporte"
                            title="Editar"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className={`${styles.accion} ${styles.accionPeligro}`}
                            onClick={() => setEliminando(r)}
                            aria-label="Eliminar reporte"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ) : (
                        <span
                          className={styles.bloqueado}
                          title="Este reporte ya no se puede modificar"
                        >
                          <Lock size={16} />
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editando && (
        <ModalEditarReporte
          key={editando.id}
          reporte={editando}
          onCerrar={() => setEditando(null)}
        />
      )}
      {eliminando && (
        <ModalEliminarReporte
          key={eliminando.id}
          reporte={eliminando}
          onCerrar={() => setEliminando(null)}
        />
      )}
    </div>
  );
}