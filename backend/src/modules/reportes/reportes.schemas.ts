import { z } from "zod";

export const crearReporteSchema = z.object({
  titulo: z.string().trim().min(5, "Mínimo 5 caracteres").max(120),
  descripcion: z.string().trim().min(10, "Mínimo 10 caracteres").max(2000),
  categoria: z.enum([
    "INFRAESTRUCTURA",
    "SEGURIDAD",
    "SALUD",
    "EDUCACION",
    "MEDIO_AMBIENTE",
    "SERVICIOS_PUBLICOS",
    "OTRO",
  ]),
  latitud: z.coerce.number().min(-90).max(90),
  longitud: z.coerce.number().min(-180).max(180),
  direccion: z.string().trim().max(200).optional(),
});

export const actualizarReporteSchema = z.object({
  titulo: z.string().trim().min(5, "Mínimo 5 caracteres").max(120),
  descripcion: z.string().trim().min(10, "Mínimo 10 caracteres").max(2000),
  categoria: z.enum([
    "INFRAESTRUCTURA",
    "SEGURIDAD",
    "SALUD",
    "EDUCACION",
    "MEDIO_AMBIENTE",
    "SERVICIOS_PUBLICOS",
    "OTRO",
  ]),
  direccion: z.string().trim().max(200),
  quitarFoto: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => v === "true"),
});