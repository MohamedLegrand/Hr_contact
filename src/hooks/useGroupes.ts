import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createGroupe, deleteGroupe, getGroupes } from '../api/groupes'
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
      notifier('Groupe créé', 'succes')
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
      notifier('Groupe supprimé', 'info')
    },
  })
}
