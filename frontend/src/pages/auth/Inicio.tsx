import { useAuth } from "../../hooks/useAuth";

export default function Inicio() {
  const { usuario, logout } = useAuth();
  return (
    <main style={{ padding: 24 }}>
      <h1>Hola, {usuario?.nombre}</h1>
      <button onClick={logout}>Cerrar sesión</button>
    </main>
  );
}