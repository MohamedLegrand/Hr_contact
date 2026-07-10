from datetime import datetime, timezone
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.models.contact import Contact
from app.models.etiquette import Etiquette
from app.models.groupe import Groupe
from app.schemas.contact import ContactCreate, ContactSearchParams, ContactUpdate


def _recuperer_etiquettes(db: Session, etiquette_ids: list[UUID]) -> list[Etiquette]:
    etiquettes = db.query(Etiquette).filter(Etiquette.id.in_(etiquette_ids)).all()
    if len(etiquettes) != len(set(etiquette_ids)):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Une ou plusieurs étiquettes sont introuvables",
        )
    return etiquettes


def _recuperer_groupes(db: Session, groupe_ids: list[UUID]) -> list[Groupe]:
    groupes = db.query(Groupe).filter(Groupe.id.in_(groupe_ids)).all()
    if len(groupes) != len(set(groupe_ids)):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Un ou plusieurs groupes sont introuvables",
        )
    return groupes


def creer_contact(db: Session, contact: ContactCreate, utilisateur_id: UUID) -> Contact:
    donnees = contact.model_dump(exclude={"etiquette_ids", "groupe_ids"})
    db_contact = Contact(**donnees, cree_par_id=utilisateur_id)

    if contact.etiquette_ids:
        db_contact.etiquettes = _recuperer_etiquettes(db, contact.etiquette_ids)
    if contact.groupe_ids:
        db_contact.groupes = _recuperer_groupes(db, contact.groupe_ids)

    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    return db_contact


def get_contact_par_id(db: Session, contact_id: UUID) -> Contact | None:
    return db.query(Contact).filter(Contact.id == contact_id).first()


def get_contacts(db: Session, params: ContactSearchParams) -> tuple[list[Contact], int]:
    requete = db.query(Contact)

    if params.query:
        pattern = f"%{params.query}%"
        requete = requete.filter(
            or_(
                Contact.prenom.ilike(pattern),
                Contact.nom.ilike(pattern),
                Contact.entreprise.ilike(pattern),
                func.array_to_string(Contact.emails, ",").ilike(pattern),
                func.array_to_string(Contact.telephones, ",").ilike(pattern),
            )
        )

    if params.etiquette_id is not None:
        requete = requete.filter(Contact.etiquettes.any(Etiquette.id == params.etiquette_id))

    if params.groupe_id is not None:
        requete = requete.filter(Contact.groupes.any(Groupe.id == params.groupe_id))

    if params.favoris_uniquement:
        requete = requete.filter(Contact.est_favori.is_(True))

    total = requete.count()
    contacts = (
        requete.order_by(Contact.nom, Contact.prenom)
        .offset(params.skip)
        .limit(params.limit)
        .all()
    )
    return contacts, total


def mettre_a_jour_contact(
    db: Session, contact_id: UUID, contact_update: ContactUpdate, utilisateur_id: UUID
) -> Contact | None:
    db_contact = get_contact_par_id(db, contact_id)
    if db_contact is None:
        return None

    donnees = contact_update.model_dump(exclude_unset=True, exclude={"etiquette_ids", "groupe_ids"})
    for champ, valeur in donnees.items():
        setattr(db_contact, champ, valeur)

    if contact_update.etiquette_ids is not None:
        db_contact.etiquettes = _recuperer_etiquettes(db, contact_update.etiquette_ids)
    if contact_update.groupe_ids is not None:
        db_contact.groupes = _recuperer_groupes(db, contact_update.groupe_ids)

    db_contact.modifie_par_id = utilisateur_id
    db_contact.modifie_le = datetime.now(timezone.utc)

    db.commit()
    db.refresh(db_contact)
    return db_contact


def supprimer_contact(db: Session, contact_id: UUID) -> bool:
    db_contact = get_contact_par_id(db, contact_id)
    if db_contact is None:
        return False
    db.delete(db_contact)
    db.commit()
    return True
