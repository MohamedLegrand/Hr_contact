import { Link, useNavigate, useParams } from 'react-router-dom'
import EnTete from '../composants/disposition/EnTete'
import Avatar from '../composants/ui/Avatar'
import Badge from '../composants/ui/Badge'
import { IconeCorbeille, IconeCrayon, IconeRetour } from '../composants/ui/Icones'
import { useContact } from '../hooks/useContacts'
import { useSupprimerContact } from '../hooks/useMutationsContact'

export default function PageDetailContact() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: contact, isLoading } = useContact(id)
  const supprimerContact = useSupprimerContact()

  async function handleSupprimer() {
    if (!id) return
    if (!window.confirm('Supprimer ce contact ?')) return
    await supprimerContact.mutateAsync(id)
    navigate('/contacts')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-canvas text-fg-default">
        <EnTete />
        <p className="px-4 py-8 text-center text-sm text-fg-muted sm:px-6">Chargement...</p>
      </div>
    )
  }

  if (!contact) {
    return (
      <div className="min-h-screen bg-canvas text-fg-default">
        <EnTete />
        <p className="px-4 py-8 text-center text-sm text-danger sm:px-6">Contact introuvable.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-canvas text-fg-default">
      <EnTete />

      <main className="mx-auto max-w-xl px-4 py-6 sm:px-6 sm:py-8">
        <Link to="/contacts" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
          <IconeRetour className="h-4 w-4" />
          Retour aux contacts
        </Link>

        <div className="mt-4 flex items-center gap-4">
          <Avatar prenom={contact.prenom} nom={contact.nom} />
          <div className="min-w-0">
            <h1 className="truncate font-display text-2xl font-bold">
              {contact.prenom} {contact.nom}
            </h1>
            {contact.poste && contact.entreprise && (
              <p className="truncate font-arial text-base text-fg-muted">
                {contact.poste} — {contact.entreprise}
              </p>
            )}
          </div>
        </div>

        {(contact.etiquettes.length > 0 || contact.groupes.length > 0) && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {contact.etiquettes.map((etiquette) => (
              <Badge key={etiquette.id} texte={etiquette.nom} couleur={etiquette.couleur} />
            ))}
            {contact.groupes.map((groupe) => (
              <Badge key={groupe.id} texte={groupe.nom} couleur="#1db954" />
            ))}
          </div>
        )}

        <dl className="mt-6 flex flex-col gap-4 rounded-lg border border-border p-4 sm:p-6">
          <div>
            <dt className="text-sm font-medium text-fg-muted">Email</dt>
            <dd className="text-fg-default">{contact.emails[0] ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-fg-muted">Téléphone</dt>
            <dd className="text-fg-default">{contact.telephones[0] ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-fg-muted">Adresse</dt>
            <dd className="text-fg-default">{contact.adresse ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-fg-muted">Notes</dt>
            <dd className="text-fg-default">{contact.notes ?? '—'}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/contacts/${contact.id}/modifier`}
            className="flex items-center gap-1.5 rounded border border-border px-4 py-2 text-sm font-medium text-fg-default hover:bg-subtle"
          >
            <IconeCrayon className="h-4 w-4" />
            Modifier
          </Link>
          <button
            onClick={handleSupprimer}
            disabled={supprimerContact.isPending}
            className="flex items-center gap-1.5 rounded border border-danger px-4 py-2 text-sm font-medium text-danger hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <IconeCorbeille className="h-4 w-4" />
            {supprimerContact.isPending ? 'Suppression...' : 'Supprimer'}
          </button>
        </div>
      </main>
    </div>
  )
}
