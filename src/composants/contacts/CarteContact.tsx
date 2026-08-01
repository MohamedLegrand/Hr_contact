import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Contact } from '../../types'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { IconeCorbeille, IconeEtoile, IconeEtoilePleine } from '../ui/Icones'
import { useSupprimerContact, useModifierContact } from '../../hooks/useMutationsContact'

interface CarteContactProps {
  contact: Contact
}

export default function CarteContact({ contact }: CarteContactProps) {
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

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/contacts/${contact.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/contacts/${contact.id}`)
      }}
      className="relative flex w-full cursor-pointer flex-col gap-3 rounded-lg border border-border bg-subtle p-4 text-left hover:border-accent group"
    >
      <div className="absolute right-3 top-3 flex items-center gap-1">
        <button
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
        <button
          onClick={handleSupprimer}
          aria-label="Supprimer le contact"
          className="rounded p-1 text-fg-muted hover:bg-danger/10 hover:text-danger md:opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <IconeCorbeille className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center gap-3 pr-16">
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
          {contact.emails[0] && (
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="truncate">{contact.emails[0]}</span>
              {contact.emails.length > 1 && (
                <span className="shrink-0 rounded-full bg-canvas border border-border px-1.5 py-0.5 text-xs">
                  +{contact.emails.length - 1}
                </span>
              )}
            </div>
          )}
          {contact.telephones[0] && (
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="truncate">{contact.telephones[0]}</span>
              {contact.telephones.length > 1 && (
                <span className="shrink-0 rounded-full bg-canvas border border-border px-1.5 py-0.5 text-xs">
                  +{contact.telephones.length - 1}
                </span>
              )}
            </div>
          )}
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

