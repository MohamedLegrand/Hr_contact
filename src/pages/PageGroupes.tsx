import { useState, type SubmitEvent } from 'react'
import axios from 'axios'
import EnTete from '../composants/disposition/EnTete'
import Badge from '../composants/ui/Badge'
import ChampTexte from '../composants/ui/ChampTexte'
import EtatVide from '../composants/ui/EtatVide'
import { IconeCorbeille, IconeGroupe, IconePlus } from '../composants/ui/Icones'
import { useCreerGroupe, useGroupes, useSupprimerGroupe } from '../hooks/useGroupes'

function extraireMessageErreur(erreur: unknown, messageParDefaut: string): string {
  if (axios.isAxiosError(erreur) && typeof erreur.response?.data?.detail === 'string') {
    return erreur.response.data.detail
  }
  return messageParDefaut
}

export default function PageGroupes() {
  const { data: groupes, isLoading, isError } = useGroupes()
  const creerGroupe = useCreerGroupe()
  const supprimerGroupe = useSupprimerGroupe()

  const [nom, setNom] = useState('')
  const [erreurCreation, setErreurCreation] = useState<string | null>(null)

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErreurCreation(null)
    try {
      await creerGroupe.mutateAsync({ nom })
      setNom('')
    } catch (erreur) {
      setErreurCreation(extraireMessageErreur(erreur, 'Impossible de créer la catégorie'))
    }
  }

  async function handleSupprimer(id: string) {
    if (!window.confirm('Supprimer cette catégorie ?')) return
    await supprimerGroupe.mutateAsync(id)
  }

  return (
    <div className="min-h-screen bg-canvas text-fg-default">
      <EnTete />

      <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="font-display text-2xl font-bold">Catégories</h1>
        <p className="mt-1 font-arial text-base text-fg-muted">
          Rassemblez vos contacts par équipe, projet ou service.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <ChampTexte
              id="nom"
              label="Nom"
              icone={<IconeGroupe className="h-4 w-4" />}
              required
              maxLength={100}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={creerGroupe.isPending}
            className="flex items-center justify-center gap-1.5 rounded-full bg-success px-5 py-2.5 text-sm font-semibold text-white hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <IconePlus className="h-4 w-4" />
            {creerGroupe.isPending ? 'Création...' : 'Créer'}
          </button>
        </form>

        {erreurCreation && (
          <p className="mt-3 rounded border border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
            {erreurCreation}
          </p>
        )}

        <div className="mt-8 rounded-lg border border-border">
          {isLoading && <p className="px-4 py-8 text-center text-sm text-fg-muted">Chargement...</p>}
          {isError && (
            <p className="px-4 py-8 text-center text-sm text-danger">Impossible de charger les catégories.</p>
          )}
          {groupes && groupes.length === 0 && (
            <EtatVide titre="Aucune catégorie" description="Crée ta première catégorie ci-dessus." />
          )}
          {groupes && groupes.length > 0 && (
            <ul className="divide-y divide-border">
              {groupes.map((groupe) => (
                <li key={groupe.id} className="flex items-center justify-between px-4 py-3">
                  <Badge texte={groupe.nom} />
                  <button
                    onClick={() => handleSupprimer(groupe.id)}
                    className="flex items-center gap-1 text-sm font-medium text-danger hover:underline"
                  >
                    <IconeCorbeille className="h-4 w-4" />
                    <span className="hidden sm:inline">Supprimer</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
