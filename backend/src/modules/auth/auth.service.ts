import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { prisma } from "../../lib/prisma";

const HASH_FALSO = await argon2.hash("contrasena-que-nunca-coincide");

export class ErrorHttp extends Error {
  constructor(public estado: number, mensaje: string) {
    super(mensaje);
  }
}

const usuarioPublico = {
  id: true,
  nombre: true,
  correo: true,
  rol: true,
  creadoEn: true,
} as const;

export function firmarToken(id: string, rol: string) {
  return jwt.sign({ sub: id, rol }, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });
}

export async function registrar(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
}) {
  const existe = await prisma.usuario.findUnique({
    where: { correo: datos.correo },
  });
  if (existe) throw new ErrorHttp(409, "Ese correo ya está registrado");

  const hash = await argon2.hash(datos.contrasena);
  return prisma.usuario.create({
    data: { nombre: datos.nombre, correo: datos.correo, contrasena: hash },
    select: usuarioPublico,
  });
}

export async function iniciarSesion(correo: string, contrasena: string) {
  const usuario = await prisma.usuario.findUnique({ where: { correo } });
  const valido = await argon2.verify(
    usuario?.contrasena ?? HASH_FALSO,
    contrasena
  );
  if (!usuario || !valido) throw new ErrorHttp(401, "Credenciales inválidas");
  if (!usuario.activo) throw new ErrorHttp(403, "Esta cuenta está desactivada");

  return prisma.usuario.findUniqueOrThrow({
    where: { id: usuario.id },
    select: usuarioPublico,
  });
}


export function obtenerUsuario(id: string) {
  return prisma.usuario.findUnique({ where: { id }, select: usuarioPublico });
}