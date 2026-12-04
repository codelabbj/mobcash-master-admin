"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"
import { toast } from "react-hot-toast"

/** Téléphone Mobcash Cancel : son code (6 caractères) le lie à une app ; il ne prend que ses annulations. */
export interface MobcashTel {
  id: string
  code: string
  app: string
  app_name: string
  label: string
  is_active: boolean
  last_seen_at: string | null
  app_version: string
  device_info: string
  created_at: string | null
}

export type MobcashTelInput = { app: string; label?: string; is_active?: boolean }

const KEY = ["mobcash-tels"]

/** Le backend a-t-il activé le Code Mobcash (MOBCASH_TEL_ENABLED dans son .env) ? Faux si la route n'existe pas. */
export function useMobcashTelsEnabled() {
  return useQuery({
    queryKey: ["mobcash-tels-status"],
    queryFn: async () => {
      try {
        return (await api.get<{ enabled: boolean }>("/mobcash/mobcash-tels/status")).data.enabled === true
      } catch {
        return false
      }
    },
    staleTime: 5 * 60_000,
    retry: false,
  })
}

export function useMobcashTels() {
  return useQuery({
    queryKey: KEY,
    queryFn: async () => (await api.get<MobcashTel[]>("/mobcash/mobcash-tels")).data,
  })
}

export function useCreateMobcashTel() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: MobcashTelInput) => (await api.post<MobcashTel>("/mobcash/mobcash-tels", data)).data,
    onSuccess: (tel) => {
      toast.success(`Téléphone créé — code ${tel.code}`)
      qc.invalidateQueries({ queryKey: KEY })
    },
  })
}

export function useUpdateMobcashTel() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<MobcashTelInput> }) =>
      (await api.patch<MobcashTel>(`/mobcash/mobcash-tels/${id}`, data)).data,
    onSuccess: () => {
      toast.success("Téléphone mis à jour")
      qc.invalidateQueries({ queryKey: KEY })
    },
  })
}

export function useDeleteMobcashTel() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/mobcash/mobcash-tels/${id}`)
    },
    onSuccess: () => {
      toast.success("Téléphone supprimé")
      qc.invalidateQueries({ queryKey: KEY })
    },
  })
}
