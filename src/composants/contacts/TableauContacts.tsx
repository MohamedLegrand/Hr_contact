import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Contact } from '../../types'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { IconeCorbeille } from '../ui/Icones'
import { useSupprimerContact } from '../../hooks/useMutationsContact'

interface TableauContactsProps {
  contacts: Contact[]
}

export default function TableauContacts({ contacts }: TableauContactsProps) {
  const navigate = useNavigate()
  const supprimerContact = useSupprimerContact()

  function handleSupprimer(e: MouseEvent<HTMLButtonElement>, id: string) {
    e.stopPropagation()
    if (!window.confirm('Supprimer ce contact ?')) return
    supprimerContact.mutate(id)
  }

  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-border text-fg-muted">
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
          <tr
            key={contact.id}
            onClick={() => navigate(`/contacts/${contact.id}`)}
            className="cursor-pointer border-b border-border hover:bg-subtle"
          >
            <td className="px-4 py-3">
              <div className="flex items-center gap-3">
                <Avatar prenom={contact.prenom} nom={contact.nom} />
                <span className="font-medium text-fg-default">
                  {contact.prenom} {contact.nom}
                </span>
              </div>
            </td>
            <td className="px-4 py-3 text-fg-muted">{contact.entreprise ?? '—'}</td>
            <td className="px-4 py-3 text-fg-muted">{contact.emails[0] ?? '—'}</td>
            <td className="px-4 py-3 text-fg-muted">{contact.telephones[0] ?? '—'}</td>
            <td className="px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {contact.etiquettes.map((etiquette) => (
                  <Badge key={etiquette.id} texte={etiquette.nom} couleur={etiquette.couleur} />
                ))}
              </div>
            </td>
            <td className="px-4 py-3 text-right">
              <button
                onClick={(e) => handleSupprimer(e, contact.id)}
                aria-label="Supprimer le contact"
                className="rounded p-1.5 text-fg-muted hover:bg-danger/10 hover:text-danger"
              >
                <IconeCorbeille className="h-4 w-4" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
