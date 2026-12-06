"""Espace d'administration : demandes de contact et publications."""
from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import require_admin
from app.db.session import get_db
from app.models import ContactRequest, Publication, SiteStatus
from app.schemas.contact import ContactRequestAdminOut, ContactStatusIn, RequestStatus
from app.schemas.content import PublicationAdminOut, PublicationIn, SiteStatusIn, SiteStatusOut

router = APIRouter(prefix="/admin", tags=["administration"], dependencies=[Depends(require_admin)])


def _get_or_404(db: Session, model, item_id: int):
    item = db.get(model, item_id)
    if item is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Élément introuvable.")
    return item


# ---------- Demandes de contact ----------

@router.get("/contacts", response_model=list[ContactRequestAdminOut])
def list_contact_requests(
    status_filter: RequestStatus | None = Query(default=None, alias="status"),
    limit: int = Query(default=200, ge=1, le=1000),
    db: Session = Depends(get_db),
):
    stmt = select(ContactRequest).order_by(ContactRequest.created_at.desc(), ContactRequest.id.desc())
    if status_filter:
        stmt = stmt.where(ContactRequest.status == status_filter)
    return db.scalars(stmt.limit(limit)).all()


@router.patch("/contacts/{request_id}", response_model=ContactRequestAdminOut)
def update_contact_status(request_id: int, payload: ContactStatusIn, db: Session = Depends(get_db)):
    req = _get_or_404(db, ContactRequest, request_id)
    req.status = payload.status
    db.commit()
    return req


# ---------- Publications ----------

@router.get("/publications", response_model=list[PublicationAdminOut])
def list_all_publications(db: Session = Depends(get_db)):
    stmt = select(Publication).order_by(Publication.published_on.desc(), Publication.id.desc())
    return db.scalars(stmt).all()


@router.post("/publications", response_model=PublicationAdminOut, status_code=status.HTTP_201_CREATED)
def create_publication(payload: PublicationIn, db: Session = Depends(get_db)):
    pub = Publication(**payload.model_dump())
    db.add(pub)
    db.commit()
    db.refresh(pub)
    return pub


@router.put("/publications/{pub_id}", response_model=PublicationAdminOut)
def update_publication(pub_id: int, payload: PublicationIn, db: Session = Depends(get_db)):
    pub = _get_or_404(db, Publication, pub_id)
    for field, value in payload.model_dump().items():
        setattr(pub, field, value)
    db.commit()
    return pub


@router.delete("/publications/{pub_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_publication(pub_id: int, db: Session = Depends(get_db)):
    db.delete(_get_or_404(db, Publication, pub_id))
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# ---------- Mode maintenance ----------

@router.put("/maintenance", response_model=SiteStatusOut)
def set_maintenance(payload: SiteStatusIn, db: Session = Depends(get_db)):
    row = db.get(SiteStatus, 1)
    if row is None:
        row = SiteStatus(id=1)
        db.add(row)
    row.maintenance = payload.maintenance
    row.message = payload.message
    db.commit()
    db.refresh(row)
    return SiteStatusOut.model_validate(row, from_attributes=True)
