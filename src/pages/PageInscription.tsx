import { useState, type SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import ChampTexte from '../composants/ui/ChampTexte'
import { IconeCadenas, IconeContacts, IconeEnveloppe, IconeRetour, IconeValider } from '../composants/ui/Icones'

export default function PageInscription() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [motDePasseConfirmation, setMotDePasseConfirmation] = useState('')
  const [erreurConfirmation, setErreurConfirmation] = useState<string | null>(null)
  const { sInscrire, enCours, erreur } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setErreurConfirmation(null)

    if (motDePasse !== motDePasseConfirmation) {
      setErreurConfirmation('Les mots de passe ne correspondent pas')
      return
    }

    try {
      await sInscrire(nom, email, motDePasse)
      navigate('/connexion')
    } catch {
      // erreur déjà exposée via `erreur`
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg-default lg:flex-row">
      <div className="hidden flex-1 flex-col justify-center gap-6 border-r border-border bg-subtle px-12 lg:flex">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">HR-Contact</span>
        <h2 className="font-serif text-xl font-bold leading-snug text-fg-default">
          Votre carnet d'adresses professionnel, <span className="text-accent">enfin organisé</span>.
        </h2>
        <p className="font-arial text-base text-fg-muted">
          Recherchez facilement, classez avec des étiquettes, collaborez avec toute l'équipe.
        </p>
        <ul className="flex flex-col gap-3 text-xs">
          <li className="flex items-center gap-2 text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Création de compte en moins d'une minute
          </li>
          <li className="flex items-center gap-2 text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Vos contacts centralisés dès le premier jour
          </li>
          <li className="flex items-center gap-2 text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-attention" />
            Gratuit pour toute l'équipe
          </li>
        </ul>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-sm rounded-lg border border-border bg-subtle p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <Link
              to="/"
              aria-label="Retour à l'accueil"
              className="flex items-center justify-center rounded p-1 text-fg-muted hover:bg-canvas hover:text-fg-default"
            >
              <IconeRetour className="h-4 w-4" />
            </Link>
            <img src="/images/logo.jpeg" alt="Hr Contact" className="h-5 w-5 rounded" />
            <span className="text-xs font-semibold tracking-wide text-fg-muted">HR-CONTACT</span>
          </div>

          <h1 className="text-center font-display text-2xl font-bold text-fg-default">Bienvenue à bord</h1>
          <p className="mt-1 text-center text-sm text-fg-muted">
            Créez votre compte et centralisez vos contacts dès aujourd'hui.
          </p>

          {erreur && (
            <p className="mt-4 rounded border border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
              {erreur}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <ChampTexte
              id="nom"
              name="nom"
              type="text"
              label="Nom"
              icone={<IconeContacts className="h-4 w-4" />}
              required
              maxLength={150}
              autoComplete="name"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              fondInput="canvas"
            />

            <ChampTexte
              id="email"
              name="email"
              type="email"
              label="Email"
              icone={<IconeEnveloppe className="h-4 w-4" />}
              required
              maxLength={255}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fondInput="canvas"
            />

            <ChampTexte
              id="mot-de-passe"
              name="mot_de_passe"
              label="Mot de passe"
              icone={<IconeCadenas className="h-4 w-4" />}
              motDePasse
              required
              minLength={8}
              maxLength={255}
              autoComplete="new-password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              fondInput="canvas"
              aide="8 caractères minimum"
            />

            <ChampTexte
              id="mot-de-passe-confirmation"
              name="mot_de_passe_confirmation"
              label="Confirmer le mot de passe"
              icone={<IconeCadenas className="h-4 w-4" />}
              motDePasse
              required
              minLength={8}
              maxLength={255}
              autoComplete="new-password"
              value={motDePasseConfirmation}
              onChange={(e) => setMotDePasseConfirmation(e.target.value)}
              fondInput="canvas"
              erreur={erreurConfirmation ?? undefined}
            />

            <button
              type="submit"
              disabled={enCours}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-success px-5 py-2.5 text-base font-semibold text-white hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <IconeValider className="h-5 w-5" />
              {enCours ? 'Création...' : 'Créer un compte'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-fg-muted">
            Déjà un compte ?{' '}
            <Link to="/connexion" className="font-medium text-accent hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
