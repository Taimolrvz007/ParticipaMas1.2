import { useAuth } from "../../hooks/useAuth";

export default function PanelEntidad() {
  const { usuario } = useAuth();
  return (
    <>
      <h1>Panel de entidad</h1>
      <p>
        Hola, {usuario?.nombre}. Aquí podrás atender los reportes de la
        comunidad. Esta pantalla está en construcción.
      </p>
    </>
  );
}