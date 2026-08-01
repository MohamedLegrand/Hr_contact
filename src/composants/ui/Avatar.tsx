interface AvatarProps {
  prenom: string
  nom: string
  taille?: 'md' | 'lg'
}

const stylesTaille = {
  md: 'h-9 w-9 text-sm',
  lg: 'h-14 w-14 text-lg',
}

export default function Avatar({ prenom, nom, taille = 'md' }: AvatarProps) {
  const initiales = `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase()

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-subtle font-semibold text-fg-default ${stylesTaille[taille]}`}
    >
      {initiales}
    </div>
  )
}
