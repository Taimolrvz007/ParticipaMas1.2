import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Reporte } from "../types/Reporte";

const obtener = (ruta: string) =>
  api<{ reportes: Reporte[] }>(ruta).then((r) => r.reportes);

export function useReportes() {
  const mios = useQuery({
    queryKey: ["reportes", "mios"],
    queryFn: () => obtener("/reportes/mios"),
  });
  const comunidad = useQuery({
    queryKey: ["reportes", "comunidad"],
    queryFn: () => obtener("/reportes"),
  });
  return { mios, comunidad };
}