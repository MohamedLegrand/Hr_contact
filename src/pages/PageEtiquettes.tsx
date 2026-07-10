import { useState, type SubmitEvent } from 'react'
import axios from 'axios'
import EnTete from '../composants/disposition/EnTete'
import Badge from '../composants/ui/Badge'
import ChampTexte from '../composants/ui/ChampTexte'
import EtatVide from '../composants/ui/EtatVide'
import { IconeCorbeille, IconeEtiquette, IconePlus } from '../composants/ui/Icones'
import { useCreerEtiquette, useEtiquettes, useSupprimerEtiquette } from '../hooks/useEtiquettes'

function extraireMessageErreur(erreur: unknown, messageParDefaut: string): string {
  if (axios.isAxiosError(erreur) && typeof erreur.response?.data?.detail === 'string') {
    return erreur.response.data.detail
  }
  return messageParDefaut
}

export default function PageEtiquettes() {
  const { data: etiquettes, isLoading, isError } = useEtiquettes()
  const creerEtiquette = useCreerEtiquette()
  const supprimerEtiquette = useSupprimerEtiquette()

  const [nom, setNom] = useState('')
  const [couleur, setCouleur] = useState('#378ADD')
  const [erreurCreation, setErreurCreation] = useState<string | null>(null)

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErreurCreation(null)
    try {
      await creerEtiquette.mutateAsync({ nom, couleur })
      setNom('')
      setCouleur('#378ADD')
    } catch (erreur) {
      setErreurCreation(extraireMessageErreur(erreur, "Impossible de créer l'étiquette"))
    }
  }

  async function handleSupprimer(id: string) {
    if (!window.confirm('Supprimer cette étiquette ?')) return
    await supprimerEtiquette.mutateAsync(id)
  }

  return (
    <div className="min-h-screen bg-canvas text-fg-default">
      <EnTete />

      <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="font-display text-2xl font-bold">Étiquettes</h1>
        <p className="mt-1 font-arial text-base text-fg-muted">
          Classez vos contacts pour les retrouver en un clin d'œil.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <ChampTexte
              id="nom"
              label="Nom"
              icone={<IconeEtiquette className="h-4 w-4" />}
              required
              maxLength={100}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="couleur" className="text-sm font-medium text-fg-muted">
                Couleur
              </label>
              <input
                id="couleur"
                type="color"
                value={couleur}
                onChange={(e) => setCouleur(e.target.value)}
                className="h-10 w-14 rounded border border-border bg-subtle"
              />
            </div>

            <button
              type="submit"
              disabled={creerEtiquette.isPending}
              className="flex items-center gap-1.5 rounded-full bg-success px-5 py-2.5 text-sm font-semibold text-white hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <IconePlus className="h-4 w-4" />
              {creerEtiquette.isPending ? 'Création...' : 'Créer'}
            </button>
          </div>
        </form>

        {erreurCreation && (
          <p className="mt-3 rounded border border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
            {erreurCreation}
          </p>
        )}

        <div className="mt-8 rounded-lg border border-border">
          {isLoading && <p className="px-4 py-8 text-center text-sm text-fg-muted">Chargement...</p>}
          {isError && (
            <p className="px-4 py-8 text-center text-sm text-danger">Impossible de charger les étiquettes.</p>
          )}
          {etiquettes && etiquettes.length === 0 && (
            <EtatVide titre="Aucune étiquette" description="Crée ta première étiquette ci-dessus." />
          )}
          {etiquettes && etiquettes.length > 0 && (
            <ul className="divide-y divide-border">
              {etiquettes.map((etiquette) => (
                <li key={etiquette.id} className="flex items-center justify-between px-4 py-3">
                  <Badge texte={etiquette.nom} couleur={etiquette.couleur} />
                  <button
                    onClick={() => handleSupprimer(etiquette.id)}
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
