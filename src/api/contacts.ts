import client from './client'
import type { Contact, ContactCreate, ContactsResponse, ContactUpdate } from '../types'

export interface ParametresRechercheContacts {
  query?: string
  etiquette_id?: string
  groupe_id?: string
  favoris_uniquement?: boolean
  skip?: number
  limit?: number
}

export async function getContacts(params: ParametresRechercheContacts = {}): Promise<ContactsResponse> {
  const { data } = await client.get<ContactsResponse>('/contacts', { params })
  return data
}

export async function getContact(id: string): Promise<Contact> {
  const { data } = await client.get<Contact>(`/contacts/${id}`)
  return data
}

export async function createContact(payload: ContactCreate): Promise<Contact> {
  const { data } = await client.post<Contact>('/contacts', payload)
  return data
}

export async function updateContact(id: string, payload: ContactUpdate): Promise<Contact> {
  const { data } = await client.put<Contact>(`/contacts/${id}`, payload)
  return data
}

export async function deleteContact(id: string): Promise<void> {
  await client.delete(`/contacts/${id}`)
}
