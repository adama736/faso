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
