import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface BoutonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primaire' | 'secondaire' | 'danger' | 'fantome'
  icone?: ReactNode
}

const stylesVariante: Record<NonNullable<BoutonProps['variante']>, string> = {
  primaire: 'rounded-full bg-success px-5 py-2.5 text-white hover:bg-success/90',
  secondaire: 'rounded border border-border text-fg-default hover:bg-subtle',
  danger: 'rounded border border-danger px-4 py-2 text-danger hover:bg-danger/10',
  fantome: 'text-sm font-medium text-accent hover:underline',
}

export default function Bouton({
  variante = 'primaire',
  icone,
  children,
  className = '',
  ...props
}: BoutonProps) {
  const taille = variante === 'secondaire' ? 'px-4 py-2' : ''
  const base =
    variante === 'fantome'
      ? 'inline-flex items-center gap-1.5'
      : `inline-flex items-center justify-center gap-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${taille}`

  return (
    <button className={`${base} ${stylesVariante[variante]} ${className}`} {...props}>
      {icone}
      {children}
    </button>
  )
}
