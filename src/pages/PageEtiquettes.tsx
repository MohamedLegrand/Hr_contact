import { useState, type SubmitEvent } from 'react'
import axios from 'axios'
import EnTete from '../composants/disposition/EnTete'
import Badge from '../composants/ui/Badge'
import ChampTexte from '../composants/ui/ChampTexte'
import EtatVide from '../composants/ui/EtatVide'
import { IconeCorbeille, IconeEtiquette, IconePlus, IconeCrayon } from '../composants/ui/Icones'
import { useCreerEtiquette, useEtiquettes, useSupprimerEtiquette, useModifierEtiquette } from '../hooks/useEtiquettes'
import type { Etiquette } from '../types'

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
  const modifierEtiquette = useModifierEtiquette()

  const [nom, setNom] = useState('')
  const [couleur, setCouleur] = useState('#378ADD')
  const [erreurCreation, setErreurCreation] = useState<string | null>(null)

  const [editionId, setEditionId] = useState<string | null>(null)
  const [nomEdition, setNomEdition] = useState('')
  const [couleurEdition, setCouleurEdition] = useState('#378ADD')
  const [erreurEdition, setErreurEdition] = useState<string | null>(null)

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

  function handleActiverEdition(etiquette: Etiquette) {
    setEditionId(etiquette.id)
    setNomEdition(etiquette.nom)
    setCouleurEdition(etiquette.couleur)
    setErreurEdition(null)
  }

  async function handleValiderEdition(e: SubmitEvent<HTMLFormElement>, id: string) {
    e.preventDefault()
    setErreurEdition(null)
    try {
      await modifierEtiquette.mutateAsync({ id, payload: { nom: nomEdition, couleur: couleurEdition } })
      setEditionId(null)
    } catch (erreur) {
      setErreurEdition(extraireMessageErreur(erreur, "Impossible de modifier l'étiquette"))
    }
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
                <li key={etiquette.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  {editionId === etiquette.id ? (
                    <div className="w-full">
                      <form onSubmit={(e) => handleValiderEdition(e, etiquette.id)} className="flex flex-1 flex-wrap items-end gap-2">
                        <div className="flex-1 min-w-[120px]">
                          <input
                            type="text"
                            required
                            value={nomEdition}
                            onChange={(e) => setNomEdition(e.target.value)}
                            className="w-full rounded border border-border bg-subtle px-3 py-1.5 text-sm text-fg-default outline-none focus:border-accent"
                          />
                        </div>
                        <input
                          type="color"
                          value={couleurEdition}
                          onChange={(e) => setCouleurEdition(e.target.value)}
                          className="h-9 w-12 rounded border border-border bg-subtle cursor-pointer"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            disabled={modifierEtiquette.isPending}
                            className="rounded bg-success px-3 py-1.5 text-xs font-semibold text-white hover:bg-success/90"
                          >
                            Sauvegarder
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditionId(null)}
                            className="rounded border border-border px-3 py-1.5 text-xs font-medium text-fg-default hover:bg-subtle"
                          >
                            Annuler
                          </button>
                        </div>
                      </form>
                      {erreurEdition && (
                        <p className="mt-2 text-xs text-danger">{erreurEdition}</p>
                      )}
                    </div>
                  ) : (
                    <>
                      <Badge texte={etiquette.nom} couleur={etiquette.couleur} />
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleActiverEdition(etiquette)}
                          className="flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                        >
                          <IconeCrayon className="h-4 w-4" />
                          <span>Modifier</span>
                        </button>
                        <button
                          onClick={() => handleSupprimer(etiquette.id)}
                          className="flex items-center gap-1 text-sm font-medium text-danger hover:underline"
                        >
                          <IconeCorbeille className="h-4 w-4" />
                          <span>Supprimer</span>
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
