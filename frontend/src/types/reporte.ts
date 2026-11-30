export type EstadoReporte =
  | "PENDIENTE"
  | "EN_PROCESO"
  | "RESUELTO"
  | "RECHAZADO";

export type CategoriaReporte =
  | "INFRAESTRUCTURA"
  | "SEGURIDAD"
  | "SALUD"
  | "EDUCACION"
  | "MEDIO_AMBIENTE"
  | "SERVICIOS_PUBLICOS"
  | "OTRO";

export interface Reporte {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: CategoriaReporte;
  estado: EstadoReporte;
  latitud: number;
  longitud: number;
  direccion: string | null;
  fotoUrl: string | null;
  creadoEn: string;
  autor: { nombre: string };
}