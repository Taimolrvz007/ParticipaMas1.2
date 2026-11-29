import type { Request, Response, NextFunction } from "express";
import { ErrorHttp } from "../modules/auth/auth.service";

export function manejarErrores(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ErrorHttp) {
    return res.status(err.estado).json({ mensaje: err.message });
  }
  console.error(err);
  res.status(500).json({ mensaje: "Error interno del servidor" });
}