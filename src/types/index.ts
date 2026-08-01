export interface Utilisateur {
  id: string
  email: string
  nom: string
  cree_le: string
}

export interface Token {
  access_token: string
  token_type: string
}

export interface UtilisateurCreate {
  email: string
  mot_de_passe: string
  nom: string
}

export interface UtilisateurLogin {
  email: string
  mot_de_passe: string
}

export interface Etiquette {
  id: string
  nom: string
  couleur: string
}

export interface EtiquetteCreate {
  nom: string
  couleur?: string
}

export interface Groupe {
  id: string
  nom: string
}

export interface GroupeCreate {
  nom: string
}

export interface Contact {
  id: string
  prenom: string
  nom: string
  entreprise: string | null
  poste: string | null
  emails: string[]
  telephones: string[]
  adresse: string | null
  notes: string | null
  champs_personnalises: Record<string, unknown> | null
  est_favori: boolean
  etiquettes: Etiquette[]
  groupes: Groupe[]
  cree_par_id: string
  modifie_par_id: string | null
  cree_par?: Utilisateur | null
  modifie_par?: Utilisateur | null
  cree_le: string
  modifie_le: string
}

export interface ContactsResponse {
  total: number
  items: Contact[]
}

export interface ContactCreate {
  prenom: string
  nom: string
  entreprise?: string | null
  poste?: string | null
  emails?: string[]
  telephones?: string[]
  adresse?: string | null
  notes?: string | null
  champs_personnalises?: Record<string, unknown> | null
  etiquette_ids?: string[]
  groupe_ids?: string[]
}

export interface ContactUpdate {
  prenom?: string
  nom?: string
  entreprise?: string | null
  poste?: string | null
  emails?: string[]
  telephones?: string[]
  adresse?: string | null
  notes?: string | null
  champs_personnalises?: Record<string, unknown> | null
  etiquette_ids?: string[]
  groupe_ids?: string[]
  est_favori?: boolean
}
