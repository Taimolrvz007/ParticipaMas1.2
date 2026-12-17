import type { Rol } from "../types/auth";

export function rutaInicio(rol: Rol): string {
  if (rol === "ADMIN") return "/admin";
  if (rol === "ENTIDAD") return "/entidad";
  return "/";
}