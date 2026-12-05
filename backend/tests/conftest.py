"""Les tests tournent sur SQLite en mémoire : pas besoin de PostgreSQL."""
import os

os.environ["AUTO_INIT_DB"] = "false"  # avant tout import de l'application
os.environ["ADMIN_TOKEN"] = ""

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy import create_engine  # noqa: E402
from sqlalchemy.orm import sessionmaker  # noqa: E402
from sqlalchemy.pool import StaticPool  # noqa: E402

from app.core.config import get_settings  # noqa: E402
from app.core.rate_limit import RateLimiter  # noqa: E402
from app.db.session import Base, get_db  # noqa: E402
from app.main import app  # noqa: E402
from app.models import (  # noqa: E402
    Country, Division, DivisionService, Document, FaqItem, Project, ProjectHighlight, TeamMember,
)

ADMIN_TOKEN = "jeton-de-test"


@pytest.fixture(autouse=True)
def _reset_rate_limits():
    RateLimiter.reset_all()


@pytest.fixture()
def admin_headers(monkeypatch):
    monkeypatch.setattr(get_settings(), "admin_token", ADMIN_TOKEN)
    return {"Authorization": f"Bearer {ADMIN_TOKEN}"}


@pytest.fixture()
def db_session():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine, expire_on_commit=False)
    with Session() as s:
        s.add_all([
            Division(id=1, slug="technologies", name="SDS Technologies", position=1,
                     services=[DivisionService(label="Cloud & DevOps", position=1)]),
            Project(id=1, code="FP", name="FASO PAY", domain="Paiements", summary="Paiements.",
                    color_from="#0F7C78", color_to="#0B1B33", position=1,
                    highlights=[ProjectHighlight(label="QR Code", position=1)]),
            Project(id=2, code="SID", name="SID", domain="Administration", summary="Registre.",
                    color_from="#C97A06", color_to="#0B1B33", position=2),
            Project(id=3, code="X", name="Brouillon", domain="Administration", summary="Caché.",
                    color_from="#000000", color_to="#000000", is_published=False, position=3),
            Country(name="Burkina Faso", description="Bureau à Ouagadougou.", is_headquarters=True, position=1),
            TeamMember(full_name="Adama Coulibaly", role="Directeur Général", position=1),
            FaqItem(question="Q ?", answer="R.", position=1),
            Document(title="Présentation de SDS", position=1),
        ])
        s.commit()
    yield Session
    engine.dispose()


@pytest.fixture()
def client(db_session):
    def _get_db():
        with db_session() as s:
            yield s

    app.dependency_overrides[get_db] = _get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
