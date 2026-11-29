export type Rol = "CIUDADANO" | "ENTIDAD" | "ADMIN";

export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  rol: Rol;
  creadoEn: string;
}