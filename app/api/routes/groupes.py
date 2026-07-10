from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.crud.groupe import creer_groupe, get_groupes, supprimer_groupe
from app.models.utilisateur import Utilisateur
from app.schemas.groupe import GroupeCreate, GroupeResponse

router = APIRouter(prefix="/groupes", tags=["groupes"])


@router.post("", response_model=GroupeResponse, status_code=status.HTTP_201_CREATED)
def create_groupe(
    groupe: GroupeCreate,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    return creer_groupe(db, groupe)


@router.get("", response_model=list[GroupeResponse])
def list_groupes(
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    return get_groupes(db)


@router.delete("/{groupe_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_groupe(
    groupe_id: UUID,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    if not supprimer_groupe(db, groupe_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Groupe introuvable")
