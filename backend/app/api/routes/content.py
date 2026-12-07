"""Lecture du contenu affiché par le site (lecture seule)."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db.session import get_db
from app.models import Country, Division, Document, FaqItem, Project, Publication, SiteStatus, TeamMember
from app.schemas.content import (
    CountryOut,
    DivisionOut,
    DocumentOut,
    FaqItemOut,
    ProjectOut,
    PublicationOut,
    SiteStatusOut,
    TeamMemberOut,
)

router = APIRouter(tags=["contenu"])


@router.get("/projects", response_model=list[ProjectOut])
def list_projects(domain: str | None = None, db: Session = Depends(get_db)):
    stmt = (
        select(Project)
        .where(Project.is_published.is_(True))
        .options(selectinload(Project.highlights))
        .order_by(Project.position)
    )
    if domain:
        stmt = stmt.where(Project.domain == domain)
    return [ProjectOut.from_model(p) for p in db.scalars(stmt)]


@router.get("/divisions", response_model=list[DivisionOut])
def list_divisions(db: Session = Depends(get_db)):
    stmt = select(Division).options(selectinload(Division.services)).order_by(Division.position)
    return db.scalars(stmt).all()


@router.get("/countries", response_model=list[CountryOut])
def list_countries(db: Session = Depends(get_db)):
    return db.scalars(select(Country).order_by(Country.position)).all()


@router.get("/team", response_model=list[TeamMemberOut])
def list_team(db: Session = Depends(get_db)):
    return db.scalars(select(TeamMember).order_by(TeamMember.position)).all()


@router.get("/faq", response_model=list[FaqItemOut])
def list_faq(db: Session = Depends(get_db)):
    return db.scalars(select(FaqItem).order_by(FaqItem.position)).all()


@router.get("/documents", response_model=list[DocumentOut])
def list_documents(db: Session = Depends(get_db)):
    return db.scalars(select(Document).order_by(Document.position)).all()


@router.get("/publications", response_model=list[PublicationOut])
def list_publications(limit: int = Query(default=24, ge=1, le=50), db: Session = Depends(get_db)):
    stmt = (
        select(Publication)
        .where(Publication.is_published.is_(True))
        .order_by(Publication.published_on.desc(), Publication.id.desc())
        .limit(limit)
    )
    return db.scalars(stmt).all()


@router.get("/status", response_model=SiteStatusOut)
def site_status(db: Session = Depends(get_db)):
    """Mode maintenance : lu par le site à chaque chargement (sans cache)."""
    row = db.get(SiteStatus, 1)
    return SiteStatusOut.model_validate(row, from_attributes=True) if row else SiteStatusOut()
