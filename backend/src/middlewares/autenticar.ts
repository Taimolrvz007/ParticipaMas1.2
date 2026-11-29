import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function autenticar(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ mensaje: "No autenticado" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
      rol: "CIUDADANO" | "ENTIDAD" | "ADMIN";
    };
    req.usuario = { id: payload.sub, rol: payload.rol };
    next();
  } catch {
    res.status(401).json({ mensaje: "Sesión inválida o expirada" });
  }
}