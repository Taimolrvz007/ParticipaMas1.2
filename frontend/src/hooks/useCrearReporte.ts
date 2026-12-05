import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Reporte } from "../types/reporte";

export function useCrearReporte() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (datos: FormData) =>
      api<{ reporte: Reporte }>("/reportes", { method: "POST", body: datos }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reportes"] }),
  });
}