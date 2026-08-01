import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface BoutonIconeProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icone: ReactNode
  ton?: 'muted' | 'danger' | 'attention'
}

const stylesTon: Record<NonNullable<BoutonIconeProps['ton']>, string> = {
  muted: 'text-fg-muted hover:bg-canvas hover:text-fg-default',
  danger: 'text-fg-muted hover:bg-danger/10 hover:text-danger',
  attention: 'text-fg-muted hover:bg-canvas hover:text-attention',
}

export default function BoutonIcone({ icone, ton = 'muted', className = '', type, ...props }: BoutonIconeProps) {
  return (
    <button type={type ?? 'button'} className={`rounded p-1.5 transition-colors ${stylesTon[ton]} ${className}`} {...props}>
      {icone}
    </button>
  )
}
