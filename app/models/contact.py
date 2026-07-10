from sqlalchemy import Boolean, Column, ForeignKey, String, Table, TIMESTAMP, Text, text
from sqlalchemy.dialects.postgresql import ARRAY, JSONB, UUID
from sqlalchemy.orm import relationship

from app.core.database import Base

contacts_etiquettes = Table(
    "contacts_etiquettes",
    Base.metadata,
    Column("contact_id", UUID(as_uuid=True), ForeignKey("contacts.id", ondelete="CASCADE"), primary_key=True),
    Column("etiquette_id", UUID(as_uuid=True), ForeignKey("etiquettes.id", ondelete="CASCADE"), primary_key=True),
)

contacts_groupes = Table(
    "contacts_groupes",
    Base.metadata,
    Column("contact_id", UUID(as_uuid=True), ForeignKey("contacts.id", ondelete="CASCADE"), primary_key=True),
    Column("groupe_id", UUID(as_uuid=True), ForeignKey("groupes.id", ondelete="CASCADE"), primary_key=True),
)


class Contact(Base):
    __tablename__ = "contacts"

    id = Column(UUID(as_uuid=True), primary_key=True, server_default=text("gen_random_uuid()"))
    prenom = Column(String(100), nullable=False)
    nom = Column(String(100), nullable=False)
    entreprise = Column(String(150))
    poste = Column(String(150))
    emails = Column(ARRAY(Text), server_default=text("'{}'"))
    telephones = Column(ARRAY(Text), server_default=text("'{}'"))
    adresse = Column(Text)
    notes = Column(Text)
    est_favori = Column(Boolean, nullable=False, server_default=text("false"))
    champs_personnalises = Column(JSONB)
    cree_par_id = Column(UUID(as_uuid=True), ForeignKey("utilisateurs.id", ondelete="RESTRICT"), nullable=False)
    modifie_par_id = Column(UUID(as_uuid=True), ForeignKey("utilisateurs.id", ondelete="SET NULL"))
    cree_le = Column(TIMESTAMP(timezone=True), nullable=False, server_default=text("now()"))
    modifie_le = Column(TIMESTAMP(timezone=True), nullable=False, server_default=text("now()"))

    cree_par = relationship("Utilisateur", back_populates="contacts_crees", foreign_keys=[cree_par_id])
    modifie_par = relationship("Utilisateur", back_populates="contacts_modifies", foreign_keys=[modifie_par_id])

    etiquettes = relationship("Etiquette", secondary=contacts_etiquettes, back_populates="contacts")
    groupes = relationship("Groupe", secondary=contacts_groupes, back_populates="contacts")
