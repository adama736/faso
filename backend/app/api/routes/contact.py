from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import ContactRequest
from app.schemas.contact import ChatIn, ChatOut, ContactRequestIn, ContactRequestOut
from app.services import assistant

router = APIRouter(tags=["échanges"])


@router.post("/contact", response_model=ContactRequestOut, status_code=status.HTTP_201_CREATED)
def create_contact_request(payload: ContactRequestIn, db: Session = Depends(get_db)):
    req = ContactRequest(**payload.model_dump())
    db.add(req)
    db.commit()
    db.refresh(req)
    return req


@router.post("/chat", response_model=ChatOut)
def chat(payload: ChatIn):
    return ChatOut(reply=assistant.answer(payload.message))
