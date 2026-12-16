import type { Request, Response } from "express";
import {
  listarEntidades,
  crearEntidad,
  editarEntidad,
  cambiarEstadoEntidad,
  restablecerContrasena,
} from "./entidades.service";

export async function listar(_req: Request, res: Response) {
  res.json({ entidades: await listarEntidades() });
}

export async function crear(req: Request, res: Response) {
  res.status(201).json({ entidad: await crearEntidad(req.body) });
}

export async function editar(req: Request, res: Response) {
  res.json({ entidad: await editarEntidad(String(req.params.id), req.body) });
}

export async function cambiarEstado(req: Request, res: Response) {
  res.json({
    entidad: await cambiarEstadoEntidad(String(req.params.id), req.body.activo),
  });
}

export async function restablecer(req: Request, res: Response) {
  await restablecerContrasena(String(req.params.id), req.body.contrasena);
  res.status(204).end();
}