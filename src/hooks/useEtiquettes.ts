import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createEtiquette, deleteEtiquette, getEtiquettes } from '../api/etiquettes'
import type { EtiquetteCreate } from '../types'
import { useNotifications } from './useNotifications'

export function useEtiquettes() {
  return useQuery({
    queryKey: ['etiquettes'],
    queryFn: getEtiquettes,
  })
}

export function useCreerEtiquette() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (payload: EtiquetteCreate) => createEtiquette(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['etiquettes'] })
      notifier('Étiquette créée', 'succes')
    },
  })
}

export function useSupprimerEtiquette() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (id: string) => deleteEtiquette(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['etiquettes'] })
      notifier('Étiquette supprimée', 'info')
    },
  })
}
