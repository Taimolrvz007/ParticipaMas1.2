import { z } from "zod";

const nombre = z
  .string()
  .trim()
  .min(2, "Mínimo 2 caracteres")
  .max(120, "Máximo 120 caracteres");
const correo = z.string().trim().toLowerCase().email("Correo inválido");
const contrasena = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .max(72, "Máximo 72 caracteres");

export const crearEntidadSchema = z.object({ nombre, correo, contrasena });
export const editarEntidadSchema = z.object({ nombre, correo });
export const contrasenaEntidadSchema = z.object({ contrasena });

export type DatosCrearEntidad = z.infer<typeof crearEntidadSchema>;
export type DatosEditarEntidad = z.infer<typeof editarEntidadSchema>;
export type DatosContrasenaEntidad = z.infer<typeof contrasenaEntidadSchema>;