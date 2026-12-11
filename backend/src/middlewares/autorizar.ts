import type { Request, Response, NextFunction } from "express";

type Rol = "CIUDADANO" | "ENTIDAD" | "ADMIN";

export const autorizar =
  (...roles: Rol[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.usuario || !roles.includes(req.usuario.rol)) {
      return res
        .status(403)
        .json({ mensaje: "No tienes permiso para hacer esto" });
    }
    next();
  };