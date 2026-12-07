from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

# Objets proposés par le formulaire de contact actuel
RequestType = Literal[
    "Demande de partenariat", "Projet de digitalisation", "Développement d’une plateforme",
    "Solution FinTech", "Infrastructure et Cloud", "Cybersécurité", "Intelligence artificielle",
    "Demande institutionnelle", "Prise de rendez-vous", "Autre demande",
]
# Anciens objets, encore présents dans les demandes déjà enregistrées
LegacyRequestType = Literal["Rendez-vous", "Informatique", "FinTech", "Partenariat", "Devis"]
RequestStatus = Literal["nouveau", "en_cours", "traite"]

EMAIL_PATTERN = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"
PHONE_PATTERN = r"^\+?[0-9 ().-]{6,30}$"
# Un humain met plus de quelques secondes à remplir le formulaire
MIN_FILL_MS = 2500


class ContactRequestIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    organization: str | None = Field(default=None, max_length=160)
    email: str | None = Field(default=None, max_length=254, pattern=EMAIL_PATTERN)
    phone: str | None = Field(default=None, max_length=40, pattern=PHONE_PATTERN)
    request_type: RequestType
    preferred_at: datetime | None = None
    message: str = Field(min_length=5, max_length=3000)
    # Protection anti-robots : champ invisible qui doit rester vide, et durée de saisie
    website: str | None = Field(default=None, max_length=200)
    elapsed_ms: int | None = Field(default=None, ge=0)

    @field_validator("website")
    @classmethod
    def _honeypot_empty(cls, v):
        if v and v.strip():
            raise ValueError("Demande refusée.")
        return None

    @field_validator("elapsed_ms")
    @classmethod
    def _not_too_fast(cls, v):
        if v is not None and v < MIN_FILL_MS:
            raise ValueError("Formulaire envoyé trop rapidement.")
        return v

    @field_validator("organization", "email", "phone", mode="before")
    @classmethod
    def _blank_to_none(cls, v):
        if isinstance(v, str):
            v = v.strip()
            return v or None
        return v

    @model_validator(mode="after")
    def _need_a_way_to_answer(self):
        if not self.email and not self.phone:
            raise ValueError("Indiquez un e-mail ou un téléphone pour être recontacté.")
        return self


class ContactRequestOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime


class ContactRequestAdminOut(ContactRequestOut):
    full_name: str
    organization: str | None
    email: str | None
    phone: str | None
    request_type: RequestType | LegacyRequestType
    preferred_at: datetime | None
    message: str
    status: RequestStatus


class ContactStatusIn(BaseModel):
    status: RequestStatus


class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=300)


class ChatOut(BaseModel):
    reply: str
