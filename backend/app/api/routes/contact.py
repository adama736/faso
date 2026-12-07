import logging

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.rate_limit import RateLimiter
from app.db.session import get_db
from app.models import ContactRequest
from app.schemas.contact import ChatIn, ChatOut, ContactRequestIn, ContactRequestOut
from app.services import assistant

logger = logging.getLogger(__name__)
router = APIRouter(tags=["échanges"])

_settings = get_settings()
contact_limiter = RateLimiter(limit=_settings.contact_rate_limit, window=600)
chat_limiter = RateLimiter(limit=_settings.chat_rate_limit, window=60)


@router.post("/contact", response_model=ContactRequestOut, status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(contact_limiter)])
def create_contact_request(payload: ContactRequestIn, db: Session = Depends(get_db)):
    req = ContactRequest(**payload.model_dump(exclude={"website", "elapsed_ms"}))
    db.add(req)
    db.commit()
    db.refresh(req)
    logger.info("Nouvelle demande de contact #%s (%s)", req.id, req.request_type)
    return req


@router.post("/chat", response_model=ChatOut, dependencies=[Depends(chat_limiter)])
def chat(payload: ChatIn):
    return ChatOut(reply=assistant.answer(payload.message))
