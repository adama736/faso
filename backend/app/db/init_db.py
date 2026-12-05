"""Initialisation automatique de la base PostgreSQL au démarrage de l'API.

- tables absentes      → exécute 01_schema.sql puis 02_seed.sql
- tables vides         → exécute seulement 02_seed.sql
- contenu déjà présent → ne fait rien
Puis, à chaque démarrage : les autres scripts (03_updates.sql…), qui doivent être rejouables.

Les scripts SQL de database/init/ restent la référence unique du schéma et du contenu.
"""
import logging
from pathlib import Path

import psycopg
from sqlalchemy import Engine, inspect, text

logger = logging.getLogger(__name__)

SCHEMA_FILE = "01_schema.sql"
SEED_FILE = "02_seed.sql"


def _run_sql_file(engine: Engine, path: Path) -> None:
    # Connexion psycopg dédiée en autocommit : les scripts gèrent eux-mêmes BEGIN/COMMIT
    # et contiennent plusieurs instructions.
    conninfo = engine.url.set(drivername="postgresql").render_as_string(hide_password=False)
    with psycopg.connect(conninfo, autocommit=True, client_encoding="utf8") as conn:
        conn.execute(path.read_text(encoding="utf-8"))
    logger.info("Script SQL exécuté : %s", path.name)


def init_database(engine: Engine, sql_dir: Path) -> None:
    if engine.dialect.name != "postgresql":
        return
    if not sql_dir.is_dir():
        logger.warning("Dossier SQL introuvable (%s) : initialisation ignorée.", sql_dir)
        return

    if not inspect(engine).has_table("divisions"):
        logger.info("Base vide : création des tables et insertion du contenu.")
        _run_sql_file(engine, sql_dir / SCHEMA_FILE)
        _run_sql_file(engine, sql_dir / SEED_FILE)
    else:
        with engine.connect() as conn:
            has_content = conn.execute(text("SELECT EXISTS (SELECT 1 FROM divisions)")).scalar()
        if not has_content:
            logger.info("Tables présentes mais vides : insertion du contenu.")
            _run_sql_file(engine, sql_dir / SEED_FILE)

    for path in sorted(sql_dir.glob("*.sql")):
        if path.name not in (SCHEMA_FILE, SEED_FILE):
            _run_sql_file(engine, path)
