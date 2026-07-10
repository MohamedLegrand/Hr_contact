from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.schemas.etiquette import EtiquetteResponse
from app.schemas.groupe import GroupeResponse


class ContactBase(BaseModel):
    prenom: str
    nom: str
    entreprise: str | None = None
    poste: str | None = None
    emails: list[str] = []
    telephones: list[str] = []
    adresse: str | None = None
    notes: str | None = None
    champs_personnalises: dict | None = None


class ContactCreate(ContactBase):
    etiquette_ids: list[UUID] = []
    groupe_ids: list[UUID] = []


class ContactUpdate(BaseModel):
    prenom: str | None = None
    nom: str | None = None
    entreprise: str | None = None
    poste: str | None = None
    emails: list[str] | None = None
    telephones: list[str] | None = None
    adresse: str | None = None
    notes: str | None = None
    champs_personnalises: dict | None = None
    etiquette_ids: list[UUID] | None = None
    groupe_ids: list[UUID] | None = None
    est_favori: bool | None = None


class ContactResponse(ContactBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    est_favori: bool
    etiquettes: list[EtiquetteResponse] = []
    groupes: list[GroupeResponse] = []
    cree_par_id: UUID
    modifie_par_id: UUID | None = None
    cree_le: datetime
    modifie_le: datetime


class ContactSearchParams(BaseModel):
    query: str | None = None
    etiquette_id: UUID | None = None
    groupe_id: UUID | None = None
    favoris_uniquement: bool = False
    skip: int = 0
    limit: int = 50
