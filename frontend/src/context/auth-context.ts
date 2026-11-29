import { createContext } from "react";
import type { Usuario } from "../types/auth";

export interface AuthContextValor {
  usuario: Usuario | null;
  cargando: boolean;
  login: (correo: string, contrasena: string) => Promise<void>;
  registro: (
    nombre: string,
    correo: string,
    contrasena: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValor | null>(null);