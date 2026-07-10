import { useContext } from 'react'
import { ContexteAuth } from '../contexte/ContexteAuth'

export function useAuth() {
  const contexte = useContext(ContexteAuth)
  if (contexte === null) {
    throw new Error("useAuth doit être utilisé à l'intérieur de <FournisseurAuth>")
  }
  return contexte
}
