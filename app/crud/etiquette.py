from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.etiquette import Etiquette
from app.schemas.etiquette import EtiquetteCreate


def creer_etiquette(db: Session, etiquette: EtiquetteCreate) -> Etiquette:
    if db.query(Etiquette).filter(Etiquette.nom == etiquette.nom).first() is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cette étiquette existe déjà",
        )
    db_etiquette = Etiquette(nom=etiquette.nom, couleur=etiquette.couleur)
    db.add(db_etiquette)
    db.commit()
    db.refresh(db_etiquette)
    return db_etiquette


def get_etiquettes(db: Session) -> list[Etiquette]:
    return db.query(Etiquette).order_by(Etiquette.nom).all()


def supprimer_etiquette(db: Session, etiquette_id: UUID) -> bool:
    db_etiquette = db.query(Etiquette).filter(Etiquette.id == etiquette_id).first()
    if db_etiquette is None:
        return False
    db.delete(db_etiquette)
    db.commit()
    return True
