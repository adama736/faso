from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class DivisionOut(ORMModel):
    id: int
    slug: str
    name: str
    regulatory_note: str | None
    services: list[str]

    @field_validator("services", mode="before")
    @classmethod
    def _labels(cls, v):
        return [s.label if hasattr(s, "label") else s for s in v]


class ProjectOut(ORMModel):
    id: int
    code: str
    name: str
    domain: str
    summary: str
    colors: list[str] = Field(description="[couleur de départ, couleur d'arrivée] du dégradé")
    highlights: list[str]

    @field_validator("highlights", mode="before")
    @classmethod
    def _labels(cls, v):
        return [h.label if hasattr(h, "label") else h for h in v]

    @classmethod
    def from_model(cls, p) -> "ProjectOut":
        return cls(
            id=p.id, code=p.code, name=p.name, domain=p.domain, summary=p.summary,
            colors=[p.color_from, p.color_to], highlights=p.highlights,
        )


class CountryOut(ORMModel):
    id: int
    name: str
    description: str
    is_headquarters: bool


class TeamMemberOut(ORMModel):
    id: int
    full_name: str
    role: str
    photo_url: str | None
    avatar_url: str | None


class FaqItemOut(ORMModel):
    id: int
    question: str
    answer: str


class DocumentOut(ORMModel):
    id: int
    title: str


# ---------- Publications ----------

URL_PATTERN = r"^(https?://|/)\S+$"  # lien complet, ou chemin du site (/images/…)


class PublicationIn(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    published_on: date
    summary: str = Field(min_length=10, max_length=2000)
    link_url: str | None = Field(default=None, max_length=500, pattern=URL_PATTERN)
    image_url: str | None = Field(default=None, max_length=500, pattern=URL_PATTERN)
    is_published: bool = True

    @field_validator("link_url", "image_url", mode="before")
    @classmethod
    def _blank_to_none(cls, v):
        if isinstance(v, str):
            v = v.strip()
            return v or None
        return v


class PublicationOut(ORMModel):
    id: int
    title: str
    published_on: date
    summary: str
    link_url: str | None
    image_url: str | None


class PublicationAdminOut(PublicationOut):
    is_published: bool
    created_at: datetime


# ---------- Mode maintenance ----------

class SiteStatusIn(BaseModel):
    maintenance: bool
    message: str | None = Field(default=None, max_length=500)

    @field_validator("message", mode="before")
    @classmethod
    def _blank_to_none(cls, v):
        if isinstance(v, str):
            v = v.strip()
            return v or None
        return v


class SiteStatusOut(BaseModel):
    maintenance: bool = False
    message: str | None = None
    updated_at: datetime | None = None
