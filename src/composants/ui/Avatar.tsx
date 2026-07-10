interface AvatarProps {
  prenom: string
  nom: string
}

export default function Avatar({ prenom, nom }: AvatarProps) {
  const initiales = `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase()

  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-subtle text-sm font-semibold text-fg-default">
      {initiales}
    </div>
  )
}
