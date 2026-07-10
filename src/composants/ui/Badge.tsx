interface BadgeProps {
  texte: string
  couleur?: string
}

export default function Badge({ texte, couleur }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
      style={{ backgroundColor: couleur ?? '#1db954' }}
    >
      {texte}
    </span>
  )
}
