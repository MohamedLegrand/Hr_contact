import { createContext, useState, type ReactNode } from 'react'
import axios from 'axios'
import { connecter, inscrire } from '../api/auth'
import { useNotifications } from '../hooks/useNotifications'

interface ContexteAuthValeur {
  token: string | null
  isAuthenticated: boolean
  enCours: boolean
  erreur: string | null
  seConnecter: (email: string, motDePasse: string) => Promise<void>
  sInscrire: (nom: string, email: string, motDePasse: string) => Promise<void>
  seDeconnecter: () => void
}

export const ContexteAuth = createContext<ContexteAuthValeur | null>(null)

function extraireMessageErreur(erreur: unknown, messageParDefaut: string): string {
  if (axios.isAxiosError(erreur) && typeof erreur.response?.data?.detail === 'string') {
    return erreur.response.data.detail
  }
  return messageParDefaut
}

export function FournisseurAuth({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'))
  const [enCours, setEnCours] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)
  const { notifier } = useNotifications()

  function stockerToken(nouveauToken: string) {
    localStorage.setItem('token', nouveauToken)
    setToken(nouveauToken)
  }

  async function seConnecter(email: string, motDePasse: string) {
    setEnCours(true)
    setErreur(null)
    try {
      const { access_token } = await connecter({ email, mot_de_passe: motDePasse })
      stockerToken(access_token)
      notifier('Connexion réussie, bienvenue !', 'succes')
    } catch (e) {
      const message = extraireMessageErreur(e, 'Email ou mot de passe incorrect')
      setErreur(message)
      notifier(message, 'erreur')
      throw e
    } finally {
      setEnCours(false)
    }
  }

  async function sInscrire(nom: string, email: string, motDePasse: string) {
    setEnCours(true)
    setErreur(null)
    try {
      await inscrire({ nom, email, mot_de_passe: motDePasse })
      notifier('Compte créé avec succès', 'succes')
    } catch (e) {
      const message = extraireMessageErreur(e, 'Impossible de créer le compte')
      setErreur(message)
      notifier(message, 'erreur')
      throw e
    } finally {
      setEnCours(false)
    }
  }

  function seDeconnecter() {
    localStorage.removeItem('token')
    setToken(null)
    notifier('Vous êtes déconnecté', 'info')
  }

  return (
    <ContexteAuth.Provider
      value={{ token, isAuthenticated: token !== null, enCours, erreur, seConnecter, sInscrire, seDeconnecter }}
    >
      {children}
    </ContexteAuth.Provider>
  )
}
