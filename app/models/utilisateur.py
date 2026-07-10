from sqlalchemy import Column, String, TIMESTAMP, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.core.database import Base


class Utilisateur(Base):
    __tablename__ = "utilisateurs"

    id = Column(UUID(as_uuid=True), primary_key=True, server_default=text("gen_random_uuid()"))
    email = Column(String(255), nullable=False, unique=True)
    mot_de_passe = Column(String(255), nullable=False)
    nom = Column(String(150), nullable=False)
    cree_le = Column(TIMESTAMP(timezone=True), nullable=False, server_default=text("now()"))

    contacts_crees = relationship(
        "Contact",
        back_populates="cree_par",
        foreign_keys="Contact.cree_par_id",
    )
    contacts_modifies = relationship(
        "Contact",
        back_populates="modifie_par",
        foreign_keys="Contact.modifie_par_id",
    )
