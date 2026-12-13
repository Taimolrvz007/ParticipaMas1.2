import { z } from "zod";

const nombre = z.string().trim().min(2, "Mínimo 2 caracteres").max(120);
const correo = z.string().trim().toLowerCase().email("Correo inválido");
const contrasena = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .max(72, "Máximo 72 caracteres");

export const crearEntidadSchema = z.object({ nombre, correo, contrasena });
export const editarEntidadSchema = z.object({ nombre, correo });
export const estadoEntidadSchema = z.object({ activo: z.boolean() });
export const contrasenaEntidadSchema = z.object({ contrasena });