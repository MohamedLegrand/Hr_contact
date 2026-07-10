interface EtatVideProps {
  titre: string
  description?: string
}

export default function EtatVide({ titre, description }: EtatVideProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
      <svg className="h-10 w-10 text-fg-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
      <p className="text-base font-semibold text-fg-default">{titre}</p>
      {description && <p className="text-sm text-fg-muted">{description}</p>}
    </div>
  )
}
