import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createGroupe, deleteGroupe, getGroupes, updateGroupe } from '../api/groupes'
import type { GroupeCreate } from '../types'
import { useNotifications } from './useNotifications'

export function useGroupes() {
  return useQuery({
    queryKey: ['groupes'],
    queryFn: getGroupes,
  })
}

export function useCreerGroupe() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (payload: GroupeCreate) => createGroupe(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groupes'] })
      notifier('Catégorie créée', 'succes')
    },
  })
}

export function useSupprimerGroupe() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (id: string) => deleteGroupe(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groupes'] })
      notifier('Catégorie supprimée', 'info')
    },
  })
}

export function useModifierGroupe() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: GroupeCreate }) => updateGroupe(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groupes'] })
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      notifier('Catégorie modifiée', 'succes')
    },
  })
}

