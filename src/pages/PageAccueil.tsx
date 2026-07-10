import { Link } from 'react-router-dom'
import { IconeContacts, IconeEtiquette, IconeRecherche } from '../composants/ui/Icones'

const atouts = [
  {
    titre: 'Ne perdez plus vos contacts',
    description: "Toutes les fiches sont centralisées et accessibles à toute l'équipe, à tout moment.",
    Icone: IconeContacts,
    couleur: 'success',
  },
  {
    titre: 'Recherchez facilement',
    description: 'Retrouvez n\'importe quel contact en quelques secondes grâce à la recherche instantanée.',
    Icone: IconeRecherche,
    couleur: 'accent',
  },
  {
    titre: 'Organisez avec des étiquettes',
    description: 'Classez vos contacts par étiquettes et groupes pour une organisation sur mesure.',
    Icone: IconeEtiquette,
    couleur: 'attention',
  },
] as const

const stylesIcone = {
  success: 'bg-success/10 text-success',
  accent: 'bg-accent/10 text-accent',
  attention: 'bg-attention/10 text-attention',
}

export default function PageAccueil() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg-default">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <img src="/images/logo.jpeg" alt="Hr Contact" className="h-10 w-auto sm:h-12" />
          <span className="hidden text-lg font-bold tracking-wide text-fg-default sm:inline">HR-CONTACT</span>
        </div>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/connexion"
            className="rounded border border-border px-3 py-1.5 text-sm font-medium text-fg-default hover:bg-subtle"
          >
            Se connecter
          </Link>
          <Link
            to="/inscription"
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent/90"
          >
            Créer un compte
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(ellipse_at_top,_rgba(30,215,96,0.15),_transparent_70%)]" />

          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-28">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-success">
              Simple. Rapide. Fiable.
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-fg-default sm:text-5xl">
              Votre <span className="text-success">carnet d'adresses</span> professionnel
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-arial text-base text-fg-muted sm:text-lg">
              Centralisez, recherchez et partagez les contacts de votre entreprise en toute simplicité.
            </p>
            <Link
              to="/inscription"
              className="mt-8 inline-block rounded-md bg-success px-6 py-3 text-base font-semibold text-white hover:bg-success/90"
            >
              Créer un compte
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {atouts.map(({ titre, description, Icone, couleur }) => (
              <div key={titre} className="rounded-lg border border-border p-6">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full ${stylesIcone[couleur]}`}>
                  <Icone className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-fg-default">{titre}</h2>
                <p className="mt-2 font-arial text-sm text-fg-muted">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-fg-muted">
        Hr Contact — usage interne
      </footer>
    </div>
  )
}
