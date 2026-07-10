from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import creer_access_token, verifier_mot_de_passe
from app.crud.utilisateur import creer_utilisateur, get_utilisateur_par_email
from app.schemas.utilisateur import Token, UtilisateurCreate, UtilisateurLogin, UtilisateurResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UtilisateurResponse)
def register(utilisateur: UtilisateurCreate, db: Session = Depends(get_db)):
    if get_utilisateur_par_email(db, utilisateur.email) is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte existe déjà avec cet email",
        )
    return creer_utilisateur(db, utilisateur)


@router.post("/login", response_model=Token)
def login(identifiants: UtilisateurLogin, db: Session = Depends(get_db)):
    identifiants_incorrects = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Email ou mot de passe incorrect",
    )

    utilisateur = get_utilisateur_par_email(db, identifiants.email)
    if utilisateur is None or not verifier_mot_de_passe(identifiants.mot_de_passe, utilisateur.mot_de_passe):
        raise identifiants_incorrects

    access_token = creer_access_token(str(utilisateur.id))
    return Token(access_token=access_token)
