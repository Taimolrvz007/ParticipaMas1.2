import { prisma } from "../../lib/prisma";
import { ErrorHttp } from "../auth/auth.service";
import { borrarFoto } from "../../lib/almacenamiento";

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

export async function actualizarReporte(
  id: string,
  autorId: string,
  datos: {
    titulo: string;
    descripcion: string;
    categoria: "INFRAESTRUCTURA" | "SEGURIDAD" | "SALUD" | "EDUCACION" | "MEDIO_AMBIENTE" | "SERVICIOS_PUBLICOS" | "OTRO";
    direccion: string;
  },
  nuevaFotoUrl: string | undefined,
  quitarFoto: boolean
) {
  const actual = await prisma.reporte.findFirst({
    where: { id, autorId },
    select: { estado: true, fotoUrl: true },
  });
  if (!actual) throw new ErrorHttp(404, "Reporte no encontrado");
  if (actual.estado !== "PENDIENTE") {
    throw new ErrorHttp(409, "Solo puedes modificar reportes pendientes");
  }

  let fotoUrl = actual.fotoUrl;
  if (nuevaFotoUrl) fotoUrl = nuevaFotoUrl;
  else if (quitarFoto) fotoUrl = null;

  const { count } = await prisma.reporte.updateMany({
    where: { id, autorId, estado: "PENDIENTE" },
    data: {
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      categoria: datos.categoria,
      direccion: datos.direccion || null,
      fotoUrl,
    },
  });
  if (count === 0) {
    throw new ErrorHttp(409, "Solo puedes modificar reportes pendientes");
  }

  if (actual.fotoUrl && actual.fotoUrl !== fotoUrl) {
    await borrarFoto(actual.fotoUrl);
  }
  return prisma.reporte.findUniqueOrThrow({
    where: { id },
    select: seleccion,
  });
}

export async function eliminarReporte(id: string, autorId: string) {
  const actual = await prisma.reporte.findFirst({
    where: { id, autorId },
    select: { estado: true, fotoUrl: true },
  });
  if (!actual) throw new ErrorHttp(404, "Reporte no encontrado");
  if (actual.estado !== "PENDIENTE") {
    throw new ErrorHttp(409, "Solo puedes eliminar reportes pendientes");
  }

  const { count } = await prisma.reporte.deleteMany({
    where: { id, autorId, estado: "PENDIENTE" },
  });
  if (count === 0) {
    throw new ErrorHttp(409, "Solo puedes eliminar reportes pendientes");
  }
  if (actual.fotoUrl) await borrarFoto(actual.fotoUrl);
}