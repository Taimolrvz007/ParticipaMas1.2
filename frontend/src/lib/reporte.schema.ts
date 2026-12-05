import { z } from "zod";

const CATEGORIAS = [
  "INFRAESTRUCTURA",
  "SEGURIDAD",
  "SALUD",
  "EDUCACION",
  "MEDIO_AMBIENTE",
  "SERVICIOS_PUBLICOS",
  "OTRO",
] as const;

export const datosReporteSchema = z.object({
  titulo: z
    .string()
    .trim()
    .min(5, "Mínimo 5 caracteres")
    .max(120, "Máximo 120 caracteres"),
  categoria: z.enum(CATEGORIAS, { message: "Elige una categoría" }),
  descripcion: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más (mínimo 10 caracteres)")
    .max(2000, "Máximo 2000 caracteres"),
  direccion: z.string().trim().max(200, "Máximo 200 caracteres"),
});

export type DatosReporte = z.infer<typeof datosReporteSchema>;