from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decoder_access_token
from app.crud.utilisateur import get_utilisateur_par_id
from app.models.utilisateur import Utilisateur

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> Utilisateur:
    identifiants_invalides = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Identifiants invalides ou expirés",
        headers={"WWW-Authenticate": "Bearer"},
    )

    utilisateur_id = decoder_access_token(token)
    if utilisateur_id is None:
        raise identifiants_invalides

    utilisateur = get_utilisateur_par_id(db, utilisateur_id)
    if utilisateur is None:
        raise identifiants_invalides

    return utilisateur
