import client from './client'
import type { Token, Utilisateur, UtilisateurCreate, UtilisateurLogin } from '../types'

export async function inscrire(donnees: UtilisateurCreate): Promise<Utilisateur> {
  const { data } = await client.post<Utilisateur>('/auth/register', donnees)
  return data
}

export async function connecter(donnees: UtilisateurLogin): Promise<Token> {
  const { data } = await client.post<Token>('/auth/login', donnees)
  return data
}
