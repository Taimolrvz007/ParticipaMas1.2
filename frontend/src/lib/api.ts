const URL_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

type ErrorCampo = { campo: string; mensaje: string };

export class ErrorApi extends Error {
  estado: number;
  errores: ErrorCampo[] | undefined;

  constructor(estado: number, mensaje: string, errores?: ErrorCampo[]) {
    super(mensaje);
    this.estado = estado;
    this.errores = errores;
  }
}

export async function api<T>(
  ruta: string,
  opciones: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${URL_BASE}${ruta}`, {
    ...opciones,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...opciones.headers },
  });

  if (res.status === 204) return undefined as T;

  const datos = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ErrorApi(
      res.status,
      datos.mensaje ?? "Error inesperado",
      datos.errores
    );
  }
  return datos as T;
}