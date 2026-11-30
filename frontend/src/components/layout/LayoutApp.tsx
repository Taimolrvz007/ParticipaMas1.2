import { Outlet } from "react-router-dom";
import { BarraSuperior } from "./BarraSuperior";
import styles from "./LayoutApp.module.css";

export function LayoutApp() {
  return (
    <>
      <BarraSuperior />
      <main className={styles.contenido}>
        <Outlet />
      </main>
    </>
  );
}