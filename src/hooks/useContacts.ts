import { useQuery } from '@tanstack/react-query'
import { getContact, getContacts, type ParametresRechercheContacts } from '../api/contacts'

export function useContacts(params: ParametresRechercheContacts = {}) {
  return useQuery({
    queryKey: ['contacts', params],
    queryFn: () => getContacts(params),
  })
}

export function useContact(id: string | undefined) {
  return useQuery({
    queryKey: ['contact', id],
    queryFn: () => getContact(id as string),
    enabled: Boolean(id),
  })
}
