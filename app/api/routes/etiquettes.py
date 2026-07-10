from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.crud.etiquette import creer_etiquette, get_etiquettes, supprimer_etiquette
from app.models.utilisateur import Utilisateur
from app.schemas.etiquette import EtiquetteCreate, EtiquetteResponse

router = APIRouter(prefix="/etiquettes", tags=["etiquettes"])


@router.post("", response_model=EtiquetteResponse, status_code=status.HTTP_201_CREATED)
def create_etiquette(
    etiquette: EtiquetteCreate,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    return creer_etiquette(db, etiquette)


@router.get("", response_model=list[EtiquetteResponse])
def list_etiquettes(
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    return get_etiquettes(db)


@router.delete("/{etiquette_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_etiquette(
    etiquette_id: UUID,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    if not supprimer_etiquette(db, etiquette_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Étiquette introuvable")
