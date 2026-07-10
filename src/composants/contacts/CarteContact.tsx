import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Contact } from '../../types'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { IconeCorbeille } from '../ui/Icones'
import { useSupprimerContact } from '../../hooks/useMutationsContact'

interface CarteContactProps {
  contact: Contact
}

export default function CarteContact({ contact }: CarteContactProps) {
  const navigate = useNavigate()
  const supprimerContact = useSupprimerContact()

  function handleSupprimer(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation()
    if (!window.confirm('Supprimer ce contact ?')) return
    supprimerContact.mutate(contact.id)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/contacts/${contact.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/contacts/${contact.id}`)
      }}
      className="relative flex w-full cursor-pointer flex-col gap-3 rounded-lg border border-border bg-subtle p-4 text-left hover:border-accent"
    >
      <button
        onClick={handleSupprimer}
        aria-label="Supprimer le contact"
        className="absolute right-3 top-3 rounded p-1 text-fg-muted hover:bg-danger/10 hover:text-danger"
      >
        <IconeCorbeille className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-3 pr-6">
        <Avatar prenom={contact.prenom} nom={contact.nom} />
        <div className="min-w-0">
          <p className="truncate font-medium text-fg-default">
            {contact.prenom} {contact.nom}
          </p>
          {contact.entreprise && <p className="truncate text-sm text-fg-muted">{contact.entreprise}</p>}
        </div>
      </div>

      {(contact.emails[0] || contact.telephones[0]) && (
        <div className="flex flex-col gap-1 text-sm text-fg-muted">
          {contact.emails[0] && <p className="truncate">{contact.emails[0]}</p>}
          {contact.telephones[0] && <p className="truncate">{contact.telephones[0]}</p>}
        </div>
      )}

      {contact.etiquettes.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {contact.etiquettes.map((etiquette) => (
            <Badge key={etiquette.id} texte={etiquette.nom} couleur={etiquette.couleur} />
          ))}
        </div>
      )}
    </div>
  )
}
