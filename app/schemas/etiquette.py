from uuid import UUID

from pydantic import BaseModel, ConfigDict


class EtiquetteCreate(BaseModel):
    nom: str
    couleur: str = "#378ADD"


class EtiquetteResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    nom: str
    couleur: str
