import { useState } from 'react'
import { Link } from 'react-router-dom'
import EnTete from '../composants/disposition/EnTete'
import TableauContacts from '../composants/contacts/TableauContacts'
import GrilleCartesContacts from '../composants/contacts/GrilleCartesContacts'
import ChampRecherche from '../composants/ui/ChampRecherche'
import EtatVide from '../composants/ui/EtatVide'
import { IconeChevronBas, IconePlus, IconeEtoile, IconeEtoilePleine } from '../composants/ui/Icones'
import { useContacts } from '../hooks/useContacts'
import { useEtiquettes } from '../hooks/useEtiquettes'
import { useGroupes } from '../hooks/useGroupes'

export default function PageListeContacts() {
  const [recherche, setRecherche] = useState('')
  const [etiquetteId, setEtiquetteId] = useState('')
  const [groupeId, setGroupeId] = useState('')
  const [favorisUniquement, setFavorisUniquement] = useState(false)
  const [menuOuvert, setMenuOuvert] = useState(false)

  const { data: etiquettes } = useEtiquettes()
  const { data: groupes } = useGroupes()
  const { data, isLoading, isError } = useContacts({
    query: recherche || undefined,
    etiquette_id: etiquetteId || undefined,
    groupe_id: groupeId || undefined,
    favoris_uniquement: favorisUniquement || undefined,
  })

  const filtresActifs = Boolean(etiquetteId || groupeId)
  const nomFiltreActif = etiquetteId
    ? etiquettes?.find((e) => e.id === etiquetteId)?.nom
    : groupeId
      ? groupes?.find((g) => g.id === groupeId)?.nom
      : null

  function choisirEtiquette(id: string) {
    setEtiquetteId(id)
    setGroupeId('')
    setMenuOuvert(false)
  }

  function choisirGroupe(id: string) {
    setGroupeId(id)
    setEtiquetteId('')
    setMenuOuvert(false)
  }

  function reinitialiser() {
    setEtiquetteId('')
    setGroupeId('')
  }

  const aDesOptions = (etiquettes && etiquettes.length > 0) || (groupes && groupes.length > 0)

  return (
    <div className="min-h-screen bg-canvas text-fg-default">
      <EnTete />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">Contacts</h1>
            {data && (
              <p className="text-sm text-fg-muted">
                {data.total} contact{data.total !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1 sm:w-72 sm:flex-none">
              <ChampRecherche value={recherche} onChange={setRecherche} />
            </div>
            <Link
              to="/contacts/nouveau"
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-success px-4 py-2 text-sm font-semibold text-white hover:bg-success/90"
            >
              <IconePlus className="h-4 w-4" />
              <span className="hidden sm:inline">Nouveau contact</span>
            </Link>
          </div>
        </div>

        <div className="relative mt-4 flex flex-wrap items-center gap-3">
          {aDesOptions && (
            <button
              type="button"
              onClick={() => setMenuOuvert((precedent) => !precedent)}
              className="flex items-center gap-1.5 rounded-full border border-border bg-subtle px-3 py-1.5 text-sm font-medium text-fg-default hover:border-accent"
            >
              Filtrer par
              <IconeChevronBas className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setFavorisUniquement((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
              favorisUniquement
                ? 'border-attention bg-attention/10 text-attention'
                : 'border-border bg-subtle text-fg-default hover:border-accent'
            }`}
          >
            {favorisUniquement ? (
              <IconeEtoilePleine className="h-4 w-4 text-attention animate-pulse" />
            ) : (
              <IconeEtoile className="h-4 w-4 text-fg-muted" />
            )}
            Favoris
          </button>

          {filtresActifs && nomFiltreActif && (
            <span className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent">
              {nomFiltreActif}
              <button onClick={reinitialiser} aria-label="Retirer le filtre" className="hover:text-fg-default">
                ×
              </button>
            </span>
          )}

            {menuOuvert && (
              <>
                <div className="fixed inset-0 z-0" onClick={() => setMenuOuvert(false)} />
                <div className="absolute left-0 top-full z-10 mt-2 w-64 rounded-lg border border-border bg-subtle p-2 shadow-lg">
                  {etiquettes && etiquettes.length > 0 && (
                    <div className="mb-2">
                      <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                        Étiquettes
                      </p>
                      {etiquettes.map((etiquette) => (
                        <button
                          key={etiquette.id}
                          onClick={() => choisirEtiquette(etiquette.id)}
                          className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-fg-default hover:bg-canvas"
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: etiquette.couleur }}
                          />
                          {etiquette.nom}
                        </button>
                      ))}
                    </div>
                  )}

                  {groupes && groupes.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-fg-muted">
                        Catégories
                      </p>
                      {groupes.map((groupe) => (
                        <button
                          key={groupe.id}
                          onClick={() => choisirGroupe(groupe.id)}
                          className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-fg-default hover:bg-canvas"
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                          {groupe.nom}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-border">
          {isLoading && <p className="px-4 py-8 text-center text-sm text-fg-muted">Chargement...</p>}
          {isError && (
            <p className="px-4 py-8 text-center text-sm text-danger">Impossible de charger les contacts.</p>
          )}
          {data && data.items.length === 0 && (
            <EtatVide
              titre="Aucun contact"
              description={
                filtresActifs
                  ? 'Aucun contact ne correspond à ce filtre.'
                  : "Les contacts créés par l'équipe apparaîtront ici."
              }
            />
          )}
          {data && data.items.length > 0 && (
            <>
              <div className="hidden overflow-x-auto md:block">
                <TableauContacts contacts={data.items} />
              </div>
              <div className="md:hidden">
                <GrilleCartesContacts contacts={data.items} />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
