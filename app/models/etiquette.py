from sqlalchemy import Column, String, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.core.database import Base
from app.models.contact import contacts_etiquettes


class Etiquette(Base):
    __tablename__ = "etiquettes"

    id = Column(UUID(as_uuid=True), primary_key=True, server_default=text("gen_random_uuid()"))
    nom = Column(String(100), nullable=False, unique=True)
    couleur = Column(String(7), nullable=False, server_default=text("'#378ADD'"))

    contacts = relationship("Contact", secondary=contacts_etiquettes, back_populates="etiquettes")
