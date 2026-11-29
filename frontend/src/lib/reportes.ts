import type { CategoriaReporte, EstadoReporte } from "../types/reporte";

export const ETIQUETA_ESTADO: Record<EstadoReporte, string> = {
  PENDIENTE: "Pendiente",
  EN_PROCESO: "En proceso",
  RESUELTO: "Resuelto",
  RECHAZADO: "Rechazado",
};

export const COLOR_ESTADO: Record<EstadoReporte, string> = {
  PENDIENTE: "#f5a623",
  EN_PROCESO: "#2f6fe4",
  RESUELTO: "#1f9d55",
  RECHAZADO: "#d93025",
};

export const ETIQUETA_CATEGORIA: Record<CategoriaReporte, string> = {
  INFRAESTRUCTURA: "Infraestructura",
  SEGURIDAD: "Seguridad",
  SALUD: "Salud",
  EDUCACION: "Educación",
  MEDIO_AMBIENTE: "Medio ambiente",
  SERVICIOS_PUBLICOS: "Servicios públicos",
  OTRO: "Otro",
};

export function formatearFecha(iso: string) {
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}