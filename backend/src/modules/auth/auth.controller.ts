import type { Request, Response } from "express";
import {
  ErrorHttp,
  registrar,
  iniciarSesion,
  obtenerUsuario,
  firmarToken,
} from "./auth.service";

const opcionesCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export async function registro(req: Request, res: Response) {
  const usuario = await registrar(req.body);
  res.cookie("token", firmarToken(usuario.id, usuario.rol), opcionesCookie);
  res.status(201).json({ usuario });
}

export async function login(req: Request, res: Response) {
  const { correo, contrasena } = req.body;
  const usuario = await iniciarSesion(correo, contrasena);
  res.cookie("token", firmarToken(usuario.id, usuario.rol), opcionesCookie);
  res.json({ usuario });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token", { ...opcionesCookie, maxAge: undefined });
  res.status(204).end();
}

export async function yo(req: Request, res: Response) {
  const usuario = await obtenerUsuario(req.usuario!.id);
  if (!usuario) throw new ErrorHttp(401, "Sesión inválida");
  res.json({ usuario });
}