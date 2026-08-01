import client from './client'
import type { Etiquette, EtiquetteCreate } from '../types'

export async function getEtiquettes(): Promise<Etiquette[]> {
  const { data } = await client.get<Etiquette[]>('/etiquettes')
  return data
}

export async function createEtiquette(payload: EtiquetteCreate): Promise<Etiquette> {
  const { data } = await client.post<Etiquette>('/etiquettes', payload)
  return data
}

export async function deleteEtiquette(id: string): Promise<void> {
  await client.delete(`/etiquettes/${id}`)
}

export async function updateEtiquette(id: string, payload: EtiquetteCreate): Promise<Etiquette> {
  const { data } = await client.put<Etiquette>(`/etiquettes/${id}`, payload)
  return data
}

