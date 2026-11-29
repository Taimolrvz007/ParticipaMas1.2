import { useEffect, useState, type ReactNode } from "react";
import { api } from "../lib/api";
import type { Usuario } from "../types/auth";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    api<{ usuario: Usuario }>("/auth/me")
      .then((r) => setUsuario(r.usuario))
      .catch(() => setUsuario(null))
      .finally(() => setCargando(false));
  }, []);

  async function login(correo: string, contrasena: string) {
    const r = await api<{ usuario: Usuario }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ correo, contrasena }),
    });
    setUsuario(r.usuario);
  }

  async function registro(nombre: string, correo: string, contrasena: string) {
    const r = await api<{ usuario: Usuario }>("/auth/registro", {
      method: "POST",
      body: JSON.stringify({ nombre, correo, contrasena }),
    });
    setUsuario(r.usuario);
  }

  async function logout() {
    await api<void>("/auth/logout", { method: "POST" });
    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, login, registro, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}