import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { IconeContacts, IconeDeconnexion, IconeEtiquette, IconeGroupe } from '../ui/Icones'

const liens = [
  { to: '/contacts', label: 'Contacts', Icone: IconeContacts },
  { to: '/etiquettes', label: 'Étiquettes', Icone: IconeEtiquette },
  { to: '/groupes', label: 'Catégories', Icone: IconeGroupe },
]

export default function EnTete() {
  const { seDeconnecter } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleDeconnexion() {
    seDeconnecter()
    navigate('/connexion')
  }

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-canvas px-4 py-3 sm:px-6">
      <div className="flex items-center gap-4 sm:gap-6">
        <Link to="/contacts" className="flex items-center gap-2">
          <img src="/images/logo.jpeg" alt="Hr Contact" className="h-9 w-auto sm:h-10" />
          <span className="hidden text-lg font-bold tracking-wide text-fg-default sm:inline">HR-CONTACT</span>
        </Link>
        <nav className="flex items-center gap-1">
          {liens.map(({ to, label, Icone }) => {
            const actif = location.pathname === to || location.pathname.startsWith(`${to}/`)
            return (
              <Link
                key={to}
                to={to}
                className={
                  actif
                    ? 'flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1.5 text-sm font-medium text-fg-default'
                    : 'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-fg-muted hover:bg-subtle hover:text-fg-default'
                }
              >
                <Icone className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
      <button
        onClick={handleDeconnexion}
        className="flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-sm font-medium text-fg-default hover:bg-subtle"
      >
        <IconeDeconnexion className="h-4 w-4" />
        <span className="hidden sm:inline">Se déconnecter</span>
      </button>
    </header>
  )
}
