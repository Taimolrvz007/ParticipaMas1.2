import { Link, NavLink } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Plus } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { rutaInicio } from "../../lib/roles";
import styles from "./BarraSuperior.module.css";

const ETIQUETA_INICIO = {
  CIUDADANO: "Inicio",
  ENTIDAD: "Reportes",
  ADMIN: "Entidades",
} as const;

export function BarraSuperior() {
  const { usuario, logout } = useAuth();
  const queryClient = useQueryClient();

  async function salir() {
    await logout();
    queryClient.clear();
  }

  const inicio = usuario ? rutaInicio(usuario.rol) : "/";
  const etiquetaInicio = usuario ? ETIQUETA_INICIO[usuario.rol] : "Inicio";
  const inicial = usuario?.nombre.trim().charAt(0).toUpperCase() ?? "?";

  return (
    <header className={styles.barra}>
      <Link to={inicio} className={styles.logo}>
        Participa<span>+</span>
      </Link>

      <nav className={styles.nav}>
        <NavLink
          to={inicio}
          end
          className={({ isActive }) =>
            `${styles.enlace} ${isActive ? styles.activo : ""}`
          }
        >
          {etiquetaInicio}
        </NavLink>
      </nav>

      <div className={styles.acciones}>
        {usuario?.rol === "CIUDADANO" && (
          <Link to="/reportes/nuevo" className={styles.botonNegro}>
            <Plus size={16} /> Nuevo reporte
          </Link>
        )}
        <div className={styles.usuario}>
          <span className={styles.avatar}>{inicial}</span>
          <span className={styles.nombre}>{usuario?.nombre}</span>
          <button
            type="button"
            className={styles.salir}
            onClick={salir}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}