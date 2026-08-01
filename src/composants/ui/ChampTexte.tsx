import { useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { IconeOeil, IconeOeilBarre } from './Icones'

interface ChampTexteProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icone: ReactNode
  aide?: string
  erreur?: string
  fondInput?: 'canvas' | 'subtle'
  motDePasse?: boolean
}

export default function ChampTexte({
  label,
  icone,
  aide,
  erreur,
  fondInput = 'subtle',
  motDePasse = false,
  id,
  type,
  ...props
}: ChampTexteProps) {
  const [visible, setVisible] = useState(false)
  const fond = fondInput === 'canvas' ? 'bg-canvas' : 'bg-subtle'
  const typeReel = motDePasse ? (visible ? 'text' : 'password') : type

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-fg-muted">
          {label}
        </label>
      )}
      <div className="relative">

        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted">{icone}</span>
        <input
          id={id}
          type={typeReel}
          {...props}
          className={`w-full rounded border ${erreur ? 'border-danger' : 'border-border'} ${fond} py-2 pl-10 ${
            motDePasse ? 'pr-10' : 'pr-3'
          } text-fg-default outline-none focus:border-accent`}
        />
        {motDePasse && (
          <button
            type="button"
            onClick={() => setVisible((precedent) => !precedent)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted hover:text-fg-default"
            aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          >
            {visible ? <IconeOeilBarre className="h-4 w-4" /> : <IconeOeil className="h-4 w-4" />}
          </button>
        )}
      </div>
      {erreur ? (
        <span className="text-xs text-danger">{erreur}</span>
      ) : (
        aide && <span className="text-xs text-fg-muted">{aide}</span>
      )}
    </div>
  )
}
