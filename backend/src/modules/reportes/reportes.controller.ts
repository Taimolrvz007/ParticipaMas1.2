import type { Request, Response } from "express";
import { crearReporte, listarComunidad, listarMios } from "./reportes.service";
import { unlink } from "node:fs/promises";
import { borrarFoto } from "../../lib/almacenamiento";
import { actualizarReporte, eliminarReporte } from "./reportes.service";

export async function crear(req: Request, res: Response) {
  const fotoUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
  try {
    const reporte = await crearReporte(req.usuario!.id, {
      ...req.body,
      fotoUrl,
    });
    res.status(201).json({ reporte });
  } catch (e) {
    if (req.file) await unlink(req.file.path).catch(() => {});
    throw e;
  }
}

export async function comunidad(_req: Request, res: Response) {
  res.json({ reportes: await listarComunidad() });
}

export async function mios(req: Request, res: Response) {
  res.json({ reportes: await listarMios(req.usuario!.id) });
}

import {
  crearReporte,
  listarComunidad,
  listarMios,
  actualizarReporte,
  eliminarReporte,
} from "./reportes.service";

export async function actualizar(req: Request, res: Response) {
  const id = String(req.params.id);
  const { quitarFoto, ...datos } = req.body;
  const nuevaFotoUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
  try {
    const reporte = await actualizarReporte(
      id,
      req.usuario!.id,
      datos,
      nuevaFotoUrl,
      quitarFoto
    );
    res.json({ reporte });
  } catch (e) {
    if (req.file) await unlink(req.file.path).catch(() => {});
    throw e;
  }
}

export async function eliminar(req: Request, res: Response) {
  await eliminarReporte(String(req.params.id), req.usuario!.id);
  res.status(204).end();
}