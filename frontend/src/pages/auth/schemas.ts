import { z } from "zod";

export const loginSchema = z.object({
  correo: z.string().trim().toLowerCase().email("Correo inválido"),
  contrasena: z.string().min(1, "Escribe tu contraseña"),
});

export const registroSchema = z.object({
  nombre: z.string().trim().min(2, "Mínimo 2 caracteres").max(80),
  correo: z.string().trim().toLowerCase().email("Correo inválido"),
  contrasena: z
    .string()
    .min(8, "Mínimo 8 caracteres")
    .max(72, "Máximo 72 caracteres"),
});

export type LoginDatos = z.infer<typeof loginSchema>;
export type RegistroDatos = z.infer<typeof registroSchema>;