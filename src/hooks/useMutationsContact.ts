import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createContact, deleteContact, updateContact } from '../api/contacts'
import type { ContactCreate, ContactUpdate } from '../types'
import { useNotifications } from './useNotifications'

export function useCreerContact() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (payload: ContactCreate) => createContact(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      notifier('Contact créé avec succès', 'succes')
    },
    onError: () => {
      notifier('Impossible de créer le contact', 'erreur')
    },
  })
}

export function useModifierContact(id: string) {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (payload: ContactUpdate) => updateContact(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      queryClient.invalidateQueries({ queryKey: ['contact', id] })
      notifier('Contact mis à jour', 'succes')
    },
    onError: () => {
      notifier('Impossible de mettre à jour le contact', 'erreur')
    },
  })
}

export function useSupprimerContact() {
  const queryClient = useQueryClient()
  const { notifier } = useNotifications()
  return useMutation({
    mutationFn: (id: string) => deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      notifier('Contact supprimé', 'info')
    },
    onError: () => {
      notifier('Impossible de supprimer le contact', 'erreur')
    },
  })
}
