from uuid import UUID

from pydantic import BaseModel, ConfigDict


class GroupeCreate(BaseModel):
    nom: str


class GroupeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    nom: str
