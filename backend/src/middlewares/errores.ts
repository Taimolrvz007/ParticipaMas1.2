import multer from "multer";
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
  if (err instanceof multer.MulterError) {
    const mensaje =
      err.code === "LIMIT_FILE_SIZE"
        ? "La foto no puede superar 5 MB"
        : "No se pudo procesar la foto";
    return res.status(400).json({ mensaje });
  }
  console.error(err);
  res.status(500).json({ mensaje: "Error interno del servidor" });
}