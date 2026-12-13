import argon2 from "argon2";
import { prisma } from "../../lib/prisma";
import { ErrorHttp } from "../auth/auth.service";

const seleccion = {
  id: true,
  nombre: true,
  correo: true,
  activo: true,
  creadoEn: true,
} as const;

function esCorreoDuplicado(e: unknown) {
  return (
    typeof e === "object" && e !== null && "code" in e && e.code === "P2002"
  );
}

export function listarEntidades() {
  return prisma.usuario.findMany({
    where: { rol: "ENTIDAD" },
    orderBy: { creadoEn: "desc" },
    select: seleccion,
  });
}

export async function crearEntidad(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
}) {
  const hash = await argon2.hash(datos.contrasena);
  try {
    return await prisma.usuario.create({
      data: {
        nombre: datos.nombre,
        correo: datos.correo,
        contrasena: hash,
        rol: "ENTIDAD",
      },
      select: seleccion,
    });
  } catch (e) {
    if (esCorreoDuplicado(e)) {
      throw new ErrorHttp(409, "Ese correo ya está registrado");
    }
    throw e;
  }
}

export async function editarEntidad(
  id: string,
  datos: { nombre: string; correo: string }
) {
  try {
    const { count } = await prisma.usuario.updateMany({
      where: { id, rol: "ENTIDAD" },
      data: { nombre: datos.nombre, correo: datos.correo },
    });
    if (count === 0) throw new ErrorHttp(404, "Entidad no encontrada");
  } catch (e) {
    if (esCorreoDuplicado(e)) {
      throw new ErrorHttp(409, "Ese correo ya está registrado");
    }
    throw e;
  }
  return prisma.usuario.findUniqueOrThrow({ where: { id }, select: seleccion });
}

export async function cambiarEstadoEntidad(id: string, activo: boolean) {
  const { count } = await prisma.usuario.updateMany({
    where: { id, rol: "ENTIDAD" },
    data: { activo },
  });
  if (count === 0) throw new ErrorHttp(404, "Entidad no encontrada");
  return prisma.usuario.findUniqueOrThrow({ where: { id }, select: seleccion });
}

export async function restablecerContrasena(id: string, contrasena: string) {
  const hash = await argon2.hash(contrasena);
  const { count } = await prisma.usuario.updateMany({
    where: { id, rol: "ENTIDAD" },
    data: { contrasena: hash },
  });
  if (count === 0) throw new ErrorHttp(404, "Entidad no encontrada");
}