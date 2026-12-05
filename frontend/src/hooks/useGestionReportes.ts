import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Reporte } from "../types/reporte";

export function useActualizarReporte() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, datos }: { id: string; datos: FormData }) =>
      api<{ reporte: Reporte }>(`/reportes/${id}`, {
        method: "PATCH",
        body: datos,
      }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["reportes"] }),
  });
}

export function useEliminarReporte() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api<void>(`/reportes/${id}`, { method: "DELETE" }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["reportes"] }),
  });
}