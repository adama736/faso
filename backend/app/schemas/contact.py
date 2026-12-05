from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

RequestType = Literal["Informatique", "FinTech", "Partenariat", "Devis"]
RequestStatus = Literal["nouveau", "en_cours", "traite"]


class ContactRequestIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    organization: str | None = Field(default=None, max_length=160)
    request_type: RequestType
    message: str = Field(min_length=5, max_length=3000)


class ContactRequestOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


class ContactRequestAdminOut(ContactRequestOut):
    full_name: str
    organization: str | None
    request_type: RequestType
    message: str
    status: RequestStatus


class ContactStatusIn(BaseModel):
    status: RequestStatus


class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=300)


class ChatOut(BaseModel):
    reply: str
