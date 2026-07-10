from sqlalchemy.orm import Session

from app.core.security import hash_mot_de_passe
from app.models.utilisateur import Utilisateur
from app.schemas.utilisateur import UtilisateurCreate


def get_utilisateur_par_id(db: Session, utilisateur_id: str) -> Utilisateur | None:
    return db.query(Utilisateur).filter(Utilisateur.id == utilisateur_id).first()


def get_utilisateur_par_email(db: Session, email: str) -> Utilisateur | None:
    return db.query(Utilisateur).filter(Utilisateur.email == email).first()


def creer_utilisateur(db: Session, utilisateur: UtilisateurCreate) -> Utilisateur:
    db_utilisateur = Utilisateur(
        email=utilisateur.email,
        mot_de_passe=hash_mot_de_passe(utilisateur.mot_de_passe),
        nom=utilisateur.nom,
    )
    db.add(db_utilisateur)
    db.commit()
    db.refresh(db_utilisateur)
    return db_utilisateur
