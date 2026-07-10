import { IconeRecherche } from './Icones'

interface ChampRechercheProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function ChampRecherche({ value, onChange, placeholder }: ChampRechercheProps) {
  return (
    <div className="relative">
      <IconeRecherche className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'Rechercher un contact...'}
        className="w-full rounded-full border border-border bg-subtle py-2 pl-9 pr-4 text-sm text-fg-default outline-none placeholder:text-fg-muted focus:border-accent"
      />
    </div>
  )
}
