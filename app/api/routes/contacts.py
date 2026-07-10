from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.crud.contact import (
    creer_contact,
    get_contact_par_id,
    get_contacts,
    mettre_a_jour_contact,
    supprimer_contact,
)
from app.models.utilisateur import Utilisateur
from app.schemas.contact import ContactCreate, ContactResponse, ContactSearchParams, ContactUpdate

router = APIRouter(prefix="/contacts", tags=["contacts"])


@router.post("", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def create_contact(
    contact: ContactCreate,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    return creer_contact(db, contact, current_user.id)


@router.get("")
def list_contacts(
    params: Annotated[ContactSearchParams, Query()],
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    contacts, total = get_contacts(db, params)
    return {"total": total, "items": [ContactResponse.model_validate(c) for c in contacts]}


@router.get("/{contact_id}", response_model=ContactResponse)
def get_contact(
    contact_id: UUID,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    contact = get_contact_par_id(db, contact_id)
    if contact is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact introuvable")
    return contact


@router.put("/{contact_id}", response_model=ContactResponse)
def update_contact(
    contact_id: UUID,
    contact_update: ContactUpdate,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    contact = mettre_a_jour_contact(db, contact_id, contact_update, current_user.id)
    if contact is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact introuvable")
    return contact


@router.delete("/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact(
    contact_id: UUID,
    db: Session = Depends(get_db),
    current_user: Utilisateur = Depends(get_current_user),
):
    if not supprimer_contact(db, contact_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact introuvable")
