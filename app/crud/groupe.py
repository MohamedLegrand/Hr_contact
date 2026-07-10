from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.groupe import Groupe
from app.schemas.groupe import GroupeCreate


def creer_groupe(db: Session, groupe: GroupeCreate) -> Groupe:
    if db.query(Groupe).filter(Groupe.nom == groupe.nom).first() is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Ce groupe existe déjà",
        )
    db_groupe = Groupe(nom=groupe.nom)
    db.add(db_groupe)
    db.commit()
    db.refresh(db_groupe)
    return db_groupe


def get_groupes(db: Session) -> list[Groupe]:
    return db.query(Groupe).order_by(Groupe.nom).all()


def supprimer_groupe(db: Session, groupe_id: UUID) -> bool:
    db_groupe = db.query(Groupe).filter(Groupe.id == groupe_id).first()
    if db_groupe is None:
        return False
    db.delete(db_groupe)
    db.commit()
    return True
