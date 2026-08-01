import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Contact } from '../../types'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { IconeCorbeille, IconeEtoile, IconeEtoilePleine } from '../ui/Icones'
import { useSupprimerContact, useModifierContact } from '../../hooks/useMutationsContact'

interface TableauContactsProps {
  contacts: Contact[]
}

function LigneContact({ contact }: { contact: Contact }) {
  const navigate = useNavigate()
  const supprimerContact = useSupprimerContact()
  const modifierContact = useModifierContact(contact.id)

  function handleSupprimer(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation()
    if (!window.confirm('Supprimer ce contact ?')) return
    supprimerContact.mutate(contact.id)
  }

  function handleToggleFavori(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation()
    modifierContact.mutate({ est_favori: !contact.est_favori })
  }

  const nbEmailsRestants = contact.emails.length - 1
  const nbTelsRestants = contact.telephones.length - 1

  return (
    <tr
      onClick={() => navigate(`/contacts/${contact.id}`)}
      className="cursor-pointer border-b border-border hover:bg-subtle transition-colors"
    >
      <td className="pl-4 py-3 w-10">
        <button
          type="button"
          onClick={handleToggleFavori}
          disabled={modifierContact.isPending}
          aria-label={contact.est_favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          className="rounded p-1 text-fg-muted hover:bg-canvas hover:text-attention"
        >
          {contact.est_favori ? (
            <IconeEtoilePleine className="h-4 w-4 text-attention" />
          ) : (
            <IconeEtoile className="h-4 w-4 text-fg-muted/40 hover:text-attention" />
          )}
        </button>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar prenom={contact.prenom} nom={contact.nom} />
          <span className="font-medium text-fg-default">
            {contact.prenom} {contact.nom}
          </span>
        </div>
      </td>
      <td className="px-4 py-3 text-fg-muted">{contact.entreprise ?? '—'}</td>
      <td className="px-4 py-3 text-fg-muted">
        <div className="flex items-center gap-1.5">
          <span className="truncate">{contact.emails[0] ?? '—'}</span>
          {nbEmailsRestants > 0 && (
            <span className="shrink-0 rounded-full bg-subtle border border-border px-1.5 py-0.5 text-xs text-fg-muted">
              +{nbEmailsRestants}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3 text-fg-muted">
        <div className="flex items-center gap-1.5">
          <span className="truncate">{contact.telephones[0] ?? '—'}</span>
          {nbTelsRestants > 0 && (
            <span className="shrink-0 rounded-full bg-subtle border border-border px-1.5 py-0.5 text-xs text-fg-muted">
              +{nbTelsRestants}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {contact.etiquettes.map((etiquette) => (
            <Badge key={etiquette.id} texte={etiquette.nom} couleur={etiquette.couleur} />
          ))}
        </div>
      </td>
      <td className="px-4 py-3 text-right">
        <button
          onClick={handleSupprimer}
          aria-label="Supprimer le contact"
          className="rounded p-1.5 text-fg-muted hover:bg-danger/10 hover:text-danger"
        >
          <IconeCorbeille className="h-4 w-4" />
        </button>
      </td>
    </tr>
  )
}

export default function TableauContacts({ contacts }: TableauContactsProps) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-border text-fg-muted bg-subtle/50">
          <th className="pl-4 py-3 w-10" aria-label="Favori" />
          <th className="px-4 py-3 font-medium">Nom</th>
          <th className="px-4 py-3 font-medium">Entreprise</th>
          <th className="px-4 py-3 font-medium">Email</th>
          <th className="px-4 py-3 font-medium">Téléphone</th>
          <th className="px-4 py-3 font-medium">Étiquettes</th>
          <th className="px-4 py-3 font-medium" aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {contacts.map((contact) => (
          <LigneContact key={contact.id} contact={contact} />
        ))}
      </tbody>
    </table>
  )
}

