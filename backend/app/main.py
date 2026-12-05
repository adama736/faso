import logging
from contextlib import asynccontextmanager

from fastapi import APIRouter, Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.api.routes import admin, contact, content
from app.core.config import get_settings
from app.db.init_db import init_database
from app.db.session import engine, get_db

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s : %(message)s")
logger = logging.getLogger("app")

settings = get_settings()


@asynccontextmanager
async def lifespan(_: FastAPI):
    if settings.auto_init_db:
        try:
            init_database(engine, settings.sql_init_dir)
        except Exception:  # l'API doit démarrer même si la base est momentanément injoignable
            logger.exception("Initialisation de la base impossible")
    if not settings.admin_token:
        logger.warning("ADMIN_TOKEN non défini : l'espace d'administration est désactivé.")
    yield


app = FastAPI(title=settings.app_name, version="1.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)

api = APIRouter(prefix="/api")
api.include_router(content.router)
api.include_router(contact.router)
api.include_router(admin.router)


@api.get("/health", tags=["système"])
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        logger.exception("Base de données injoignable")
        return JSONResponse({"status": "degraded", "database": "error"}, status_code=503)
    return {"status": "ok", "database": "ok"}


app.include_router(api)


@app.get("/", include_in_schema=False)
def root():
    return {"name": settings.app_name, "docs": "/docs", "health": "/api/health"}
