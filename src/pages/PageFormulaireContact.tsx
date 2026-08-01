import { useEffect, useState, type SubmitEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EnTete from '../composants/disposition/EnTete'
import ChampTexte from '../composants/ui/ChampTexte'
import { useContact } from '../hooks/useContacts'
import { useCreerContact, useModifierContact } from '../hooks/useMutationsContact'
import { useEtiquettes } from '../hooks/useEtiquettes'
import { useGroupes } from '../hooks/useGroupes'
import {
  IconeBatiment,
  IconeContacts,
  IconeDocument,
  IconeEnveloppe,
  IconeLocalisation,
  IconeMallette,
  IconeTelephone,
  IconeValider,
} from '../composants/ui/Icones'

export default function PageFormulaireContact() {
  const { id } = useParams<{ id: string }>()
  const modeEdition = Boolean(id)
  const navigate = useNavigate()

  const { data: contactExistant } = useContact(id)
  const { data: etiquettes } = useEtiquettes()
  const { data: groupes } = useGroupes()
  const creerContact = useCreerContact()
  const modifierContact = useModifierContact(id ?? '')

  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [entreprise, setEntreprise] = useState('')
  const [poste, setPoste] = useState('')
  const [emails, setEmails] = useState<string[]>([''])
  const [telephones, setTelephones] = useState<string[]>([''])
  const [adresse, setAdresse] = useState('')
  const [notes, setNotes] = useState('')
  const [etiquetteIds, setEtiquetteIds] = useState<string[]>([])
  const [groupeIds, setGroupeIds] = useState<string[]>([])

  useEffect(() => {
    if (contactExistant) {
      setPrenom(contactExistant.prenom)
      setNom(contactExistant.nom)
      setEntreprise(contactExistant.entreprise ?? '')
      setPoste(contactExistant.poste ?? '')
      setEmails(contactExistant.emails && contactExistant.emails.length > 0 ? contactExistant.emails : [''])
      setTelephones(contactExistant.telephones && contactExistant.telephones.length > 0 ? contactExistant.telephones : [''])
      setAdresse(contactExistant.adresse ?? '')
      setNotes(contactExistant.notes ?? '')
      setEtiquetteIds(contactExistant.etiquettes.map((etiquette) => etiquette.id))
      setGroupeIds(contactExistant.groupes.map((groupe) => groupe.id))
    }
  }, [contactExistant])

  const enCours = creerContact.isPending || modifierContact.isPending
  const enErreur = creerContact.isError || modifierContact.isError

  function toggleEtiquette(etiquetteId: string) {
    setEtiquetteIds((precedent) =>
      precedent.includes(etiquetteId)
        ? precedent.filter((id) => id !== etiquetteId)
        : [...precedent, etiquetteId],
    )
  }

  function toggleGroupe(groupeId: string) {
    setGroupeIds((precedent) =>
      precedent.includes(groupeId) ? precedent.filter((id) => id !== groupeId) : [...precedent, groupeId],
    )
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const payload = {
      prenom,
      nom,
      entreprise: entreprise || null,
      poste: poste || null,
      emails: emails.map(e => e.trim()).filter(Boolean),
      telephones: telephones.map(t => t.trim()).filter(Boolean),
      adresse: adresse || null,
      notes: notes || null,
      etiquette_ids: etiquetteIds,
      groupe_ids: groupeIds,
    }

    try {
      if (modeEdition && id) {
        await modifierContact.mutateAsync(payload)
        navigate(`/contacts/${id}`)
      } else {
        const contact = await creerContact.mutateAsync(payload)
        navigate(`/contacts/${contact.id}`)
      }
    } catch {
      // erreur déjà exposée via `enErreur`
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-fg-default">
      <EnTete />

      <main className="mx-auto max-w-xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="font-display text-2xl font-bold">
          {modeEdition ? 'Modifier le contact' : 'Nouveau contact'}
        </h1>

        {enErreur && (
          <p className="mt-4 rounded border border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
            Une erreur est survenue, réessaie.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 rounded-lg border border-border p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ChampTexte
              id="prenom"
              label="Prénom"
              icone={<IconeContacts className="h-4 w-4" />}
              required
              maxLength={100}
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
            />
            <ChampTexte
              id="nom"
              label="Nom"
              icone={<IconeContacts className="h-4 w-4" />}
              required
              maxLength={100}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>

          <ChampTexte
            id="entreprise"
            label="Entreprise"
            icone={<IconeBatiment className="h-4 w-4" />}
            maxLength={150}
            value={entreprise}
            onChange={(e) => setEntreprise(e.target.value)}
          />

          <ChampTexte
            id="poste"
            label="Poste"
            icone={<IconeMallette className="h-4 w-4" />}
            maxLength={150}
            value={poste}
            onChange={(e) => setPoste(e.target.value)}
          />

          {/* Emails */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-fg-muted flex items-center gap-1.5">
              <IconeEnveloppe className="h-4 w-4" />
              Emails
            </span>
            {emails.map((val, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="flex-1">
                  <ChampTexte
                    id={`email-${idx}`}
                    type="email"
                    placeholder="adresse@email.com"
                    icone={<IconeEnveloppe className="h-4 w-4" />}
                    value={val}
                    onChange={(e) => {
                      const copie = [...emails]
                      copie[idx] = e.target.value
                      setEmails(copie)
                    }}
                  />
                </div>
                {emails.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setEmails(emails.filter((_, i) => i !== idx))}
                    className="p-2 text-danger hover:bg-danger/10 rounded font-semibold text-lg"
                    title="Supprimer cet email"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setEmails([...emails, ''])}
              className="text-xs text-accent hover:underline self-start font-medium mt-1"
            >
              + Ajouter un email
            </button>
          </div>

          {/* Téléphones */}
          <div className="flex flex-col gap-2 mt-2">
            <span className="text-sm font-medium text-fg-muted flex items-center gap-1.5">
              <IconeTelephone className="h-4 w-4" />
              Téléphones
            </span>
            {telephones.map((val, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="flex-1">
                  <ChampTexte
                    id={`telephone-${idx}`}
                    placeholder="+33 6 12 34 56 78"
                    icone={<IconeTelephone className="h-4 w-4" />}
                    value={val}
                    onChange={(e) => {
                      const copie = [...telephones]
                      copie[idx] = e.target.value
                      setTelephones(copie)
                    }}
                  />
                </div>
                {telephones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTelephones(telephones.filter((_, i) => i !== idx))}
                    className="p-2 text-danger hover:bg-danger/10 rounded font-semibold text-lg"
                    title="Supprimer ce téléphone"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setTelephones([...telephones, ''])}
              className="text-xs text-accent hover:underline self-start font-medium mt-1"
            >
              + Ajouter un téléphone
            </button>
          </div>


          <ChampTexte
            id="adresse"
            label="Adresse"
            icone={<IconeLocalisation className="h-4 w-4" />}
            value={adresse}
            onChange={(e) => setAdresse(e.target.value)}
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="notes" className="flex items-center gap-1.5 text-sm font-medium text-fg-muted">
              <IconeDocument className="h-4 w-4" />
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded border border-border bg-subtle px-3 py-2 text-fg-default outline-none focus:border-accent"
            />
          </div>

          {etiquettes && etiquettes.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg-muted">Étiquettes</span>
              <div className="flex flex-wrap gap-2">
                {etiquettes.map((etiquette) => {
                  const selectionnee = etiquetteIds.includes(etiquette.id)
                  return (
                    <button
                      key={etiquette.id}
                      type="button"
                      onClick={() => toggleEtiquette(etiquette.id)}
                      className={
                        selectionnee
                          ? 'rounded-full px-3 py-1 text-xs font-medium text-white'
                          : 'rounded-full border border-border px-3 py-1 text-xs font-medium text-fg-muted hover:bg-subtle'
                      }
                      style={selectionnee ? { backgroundColor: etiquette.couleur } : undefined}
                    >
                      {etiquette.nom}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {groupes && groupes.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg-muted">Catégories</span>
              <div className="flex flex-wrap gap-2">
                {groupes.map((groupe) => {
                  const selectionne = groupeIds.includes(groupe.id)
                  return (
                    <button
                      key={groupe.id}
                      type="button"
                      onClick={() => toggleGroupe(groupe.id)}
                      className={
                        selectionne
                          ? 'rounded-full bg-accent px-3 py-1 text-xs font-medium text-white'
                          : 'rounded-full border border-border px-3 py-1 text-xs font-medium text-fg-muted hover:bg-subtle'
                      }
                    >
                      {groupe.nom}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={enCours}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-success px-5 py-2.5 text-base font-semibold text-white hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <IconeValider className="h-5 w-5" />
            {enCours ? 'Enregistrement...' : modeEdition ? 'Enregistrer' : 'Créer le contact'}
          </button>
        </form>
      </main>
    </div>
  )
}
