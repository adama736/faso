"""Espace d'administration : consultation et suivi des demandes de contact."""
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import require_admin
from app.db.session import get_db
from app.models import ContactRequest
from app.schemas.contact import ContactRequestAdminOut, ContactStatusIn, RequestStatus

router = APIRouter(prefix="/admin", tags=["administration"], dependencies=[Depends(require_admin)])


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
    req = db.get(ContactRequest, request_id)
    if req is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Demande introuvable.")
    req.status = payload.status
    db.commit()
    return req
