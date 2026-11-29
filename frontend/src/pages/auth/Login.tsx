import { useAuth } from "../../hooks/useAuth";
import { useReportes } from "../../hooks/useReportes";
import { TarjetasResumen } from "../../components/reportes/TarjetasResumen";
import { PanelReportes } from "../../components/reportes/PanelReportes";
import { MapaReportes } from "../../components/reportes/MapaReportes";
import type { Reporte } from "../../types/reporte";
import styles from "./Inicio.module.css";

const VACIO: Reporte[] = [];

export default function Inicio() {
  const { usuario } = useAuth();
  const { mios, comunidad } = useReportes();

  return (
    <>
      <header className={styles.encabezado}>
        <h1>Hola, {usuario?.nombre}</h1>
        <p>Esto es lo que está pasando en tu comunidad.</p>
      </header>

      <TarjetasResumen reportes={mios.data} cargando={mios.isPending} />

      <div className={styles.rejilla}>
        <section className={styles.panel}>
          <PanelReportes mios={mios} comunidad={comunidad} />
        </section>
        <section className={`${styles.panel} ${styles.mapaPanel}`}>
          <MapaReportes reportes={comunidad.data ?? VACIO} />
        </section>
      </div>
    </>
  );
}