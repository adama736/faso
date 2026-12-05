from functools import lru_cache
from pathlib import Path

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

# backend/app/core/config.py → racine du dépôt
_REPO_ROOT = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "SDS API"
    database_url: str = "postgresql+psycopg://sds:sds@localhost:5432/sds"
    cors_origins: str = "http://localhost:5173"

    # Crée les tables et insère le contenu au démarrage si la base est vide.
    auto_init_db: bool = True
    sql_init_dir: Path = _REPO_ROOT / "database" / "init"

    # Jeton de l'espace d'administration. Vide = administration désactivée.
    admin_token: str = ""

    # Anti-spam : nombre de requêtes autorisées par adresse IP et par fenêtre.
    contact_rate_limit: int = 5          # par 10 minutes
    chat_rate_limit: int = 30            # par minute

    @field_validator("database_url")
    @classmethod
    def _use_psycopg_driver(cls, v: str) -> str:
        # Render (et d'autres hébergeurs) fournissent postgres:// ou postgresql://
        for prefix in ("postgres://", "postgresql://"):
            if v.startswith(prefix):
                return "postgresql+psycopg://" + v[len(prefix):]
        return v

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip().rstrip("/") for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
