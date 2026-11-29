import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

export const validar =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const resultado = schema.safeParse(req.body);
    if (!resultado.success) {
      return res.status(400).json({
        mensaje: "Datos inválidos",
        errores: resultado.error.issues.map((i) => ({
          campo: i.path.join("."),
          mensaje: i.message,
        })),
      });
    }
    req.body = resultado.data;
    next();
  };