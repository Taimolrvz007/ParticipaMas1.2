import path from "node:path";
import { unlink } from "node:fs/promises";

export const CARPETA_UPLOADS = path.join(process.cwd(), "uploads");

export async function borrarFoto(fotoUrl: string) {
  const archivo = path.basename(fotoUrl);
  await unlink(path.join(CARPETA_UPLOADS, archivo)).catch(() => {});
}