import { useContext } from 'react'
import { ContexteNotifications } from '../contexte/ContexteNotifications'

export function useNotifications() {
  const contexte = useContext(ContexteNotifications)
  if (contexte === null) {
    throw new Error("useNotifications doit être utilisé à l'intérieur de <FournisseurNotifications>")
  }
  return contexte
}
