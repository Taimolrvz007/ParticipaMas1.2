import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Entidad } from "../types/entidad";

const CLAVE = ["admin", "entidades"];

export function useEntidades() {
  return useQuery({
    queryKey: CLAVE,
    queryFn: () =>
      api<{ entidades: Entidad[] }>("/admin/entidades").then((r) => r.entidades),
  });
}

function useRefrescar() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: CLAVE });
}

export function useCrearEntidad() {
  const refrescar = useRefrescar();
  return useMutation({
    mutationFn: (datos: { nombre: string; correo: string; contrasena: string }) =>
      api<{ entidad: Entidad }>("/admin/entidades", {
        method: "POST",
        body: JSON.stringify(datos),
      }),
    onSettled: refrescar,
  });
}

export function useEditarEntidad() {
  const refrescar = useRefrescar();
  return useMutation({
    mutationFn: ({ id, datos }: { id: string; datos: { nombre: string; correo: string } }) =>
      api<{ entidad: Entidad }>(`/admin/entidades/${id}`, {
        method: "PATCH",
        body: JSON.stringify(datos),
      }),
    onSettled: refrescar,
  });
}

export function useCambiarEstadoEntidad() {
  const refrescar = useRefrescar();
  return useMutation({
    mutationFn: ({ id, activo }: { id: string; activo: boolean }) =>
      api<{ entidad: Entidad }>(`/admin/entidades/${id}/estado`, {
        method: "PATCH",
        body: JSON.stringify({ activo }),
      }),
    onSettled: refrescar,
  });
}

export function useRestablecerContrasena() {
  return useMutation({
    mutationFn: ({ id, contrasena }: { id: string; contrasena: string }) =>
      api<void>(`/admin/entidades/${id}/contrasena`, {
        method: "PUT",
        body: JSON.stringify({ contrasena }),
      }),
  });
}