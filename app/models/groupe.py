from sqlalchemy import Column, String, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.core.database import Base
from app.models.contact import contacts_groupes


class Groupe(Base):
    __tablename__ = "groupes"

    id = Column(UUID(as_uuid=True), primary_key=True, server_default=text("gen_random_uuid()"))
    nom = Column(String(100), nullable=False, unique=True)

    contacts = relationship("Contact", secondary=contacts_groupes, back_populates="groupes")
