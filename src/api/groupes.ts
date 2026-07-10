import client from './client'
import type { Groupe, GroupeCreate } from '../types'

export async function getGroupes(): Promise<Groupe[]> {
  const { data } = await client.get<Groupe[]>('/groupes')
  return data
}

export async function createGroupe(payload: GroupeCreate): Promise<Groupe> {
  const { data } = await client.post<Groupe>('/groupes', payload)
  return data
}

export async function deleteGroupe(id: string): Promise<void> {
  await client.delete(`/groupes/${id}`)
}
