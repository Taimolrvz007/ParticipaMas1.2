import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

export async function autenticar(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ mensaje: "No autenticado" });

  let id: string;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
    };
    id = payload.sub;
  } catch {
    return res.status(401).json({ mensaje: "Sesión inválida o expirada" });
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id },
    select: { id: true, rol: true, activo: true },
  });
  if (!usuario || !usuario.activo) {
    return res.status(401).json({ mensaje: "Sesión inválida o expirada" });
  }

  req.usuario = { id: usuario.id, rol: usuario.rol };
  next();
}