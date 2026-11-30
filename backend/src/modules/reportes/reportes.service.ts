import { prisma } from "../../lib/prisma";

const seleccion = {
  id: true,
  titulo: true,
  descripcion: true,
  categoria: true,
  estado: true,
  latitud: true,
  longitud: true,
  direccion: true,
  fotoUrl: true,
  creadoEn: true,
  autor: { select: { nombre: true } },
} as const;

export function crearReporte(
  autorId: string,
  datos: {
    titulo: string;
    descripcion: string;
    categoria: "INFRAESTRUCTURA" | "SEGURIDAD" | "SALUD" | "EDUCACION" | "MEDIO_AMBIENTE" | "SERVICIOS_PUBLICOS" | "OTRO";
    latitud: number;
    longitud: number;
    direccion?: string | undefined;
    fotoUrl?: string | undefined;
  }
) {
  return prisma.reporte.create({
    data: { ...datos, autorId },
    select: seleccion,
  });
}

export function listarComunidad() {
  return prisma.reporte.findMany({
    orderBy: { creadoEn: "desc" },
    take: 100,
    select: seleccion,
  });
}

export function listarMios(autorId: string) {
  return prisma.reporte.findMany({
    where: { autorId },
    orderBy: { creadoEn: "desc" },
    select: seleccion,
  });
}