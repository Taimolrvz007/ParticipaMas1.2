import type { Request, Response } from "express";
import { crearReporte, listarComunidad, listarMios } from "./reportes.service";

export async function crear(req: Request, res: Response) {
  const reporte = await crearReporte(req.usuario!.id, req.body);
  res.status(201).json({ reporte });
}

export async function comunidad(_req: Request, res: Response) {
  res.json({ reportes: await listarComunidad() });
}

export async function mios(req: Request, res: Response) {
  res.json({ reportes: await listarMios(req.usuario!.id) });
}