const TIPOS = ["image/jpeg", "image/png", "image/webp"];
const MAXIMO = 5 * 1024 * 1024;

export function validarFoto(archivo: File): string | null {
  if (!TIPOS.includes(archivo.type)) return "La foto debe ser JPG, PNG o WebP";
  if (archivo.size > MAXIMO) return "La foto no puede superar 5 MB";
  return null;
}