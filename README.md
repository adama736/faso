# Sahel Digital Système (SDS) – site vitrine

Site vitrine de SDS, découpé en trois parties :

| Dossier      | Technologie                         | Rôle |
|--------------|-------------------------------------|------|
| `frontend/`  | React 18 + Vite                     | Interface du site (composants, styles, appels à l'API) |
| `backend/`   | Python 3.12 + FastAPI + SQLAlchemy  | API REST : contenu du site, formulaire de contact, assistant |
| `database/`  | PostgreSQL 16                       | Schéma SQL et données initiales |

La maquette d'origine (un seul fichier HTML) est conservée dans `docs/maquette-originale.html`.

## Arborescence

```
BF/
├── docker-compose.yml          PostgreSQL + API en une commande
├── database/
│   └── init/
│       ├── 01_schema.sql       tables
│       └── 02_seed.sql         contenu initial (projets, équipe, FAQ…)
├── backend/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   ├── app/
│   │   ├── main.py             création de l'application FastAPI
│   │   ├── core/config.py      configuration (variables d'environnement)
│   │   ├── db/session.py       connexion PostgreSQL
│   │   ├── models/             tables SQLAlchemy
│   │   ├── schemas/            validation des entrées / sorties (Pydantic)
│   │   ├── api/routes/         routes HTTP
│   │   └── services/           logique métier (assistant)
│   └── tests/                  tests (SQLite en mémoire, sans PostgreSQL)
├── frontend/
│   ├── package.json
│   ├── vite.config.js          proxy /api → localhost:8000 en développement
│   ├── index.html
│   ├── public/                 favicon, photos de l'équipe
│   └── src/
│       ├── main.jsx, App.jsx
│       ├── config/site.js      téléphones, WhatsApp, menu
│       ├── content/static.js   textes fixes (savoir-faire, méthode, technos…)
│       ├── services/api.js     client HTTP
│       ├── hooks/              useApi, préférences, effets visuels
│       ├── components/
│       │   ├── common/         Logo, Heading, ApiStatus, CopyButton
│       │   ├── layout/         Header, Footer, ScrollExtras
│       │   ├── sections/       une section du site par fichier
│       │   └── chat/           assistant
│       └── styles/             global.css (styles d'origine), additions.css
└── docs/
```

## Ce qui vient de la base de données

| Endpoint              | Table(s)                                | Section du site |
|-----------------------|-----------------------------------------|-----------------|
| `GET  /api/projects`  | `projects`, `project_highlights`        | Projets stratégiques |
| `GET  /api/divisions` | `divisions`, `division_services`        | Deux divisions |
| `GET  /api/countries` | `countries`                             | International |
| `GET  /api/team`      | `team_members`                          | Équipe + diaporama |
| `GET  /api/faq`       | `faq_items`                             | FAQ |
| `GET  /api/documents` | `documents`                             | Documents sur demande |
| `POST /api/contact`   | `contact_requests`                      | Formulaire de contact |
| `POST /api/chat`      | –                                       | Assistant (réponses par mots-clés) |
| `GET  /api/health`    | –                                       | Vérification |

Documentation interactive de l'API : http://localhost:8000/docs

## Démarrage

### 1. Base de données

**Avec Docker** (PostgreSQL + API) :

```bash
docker compose up --build
```

**Sans Docker**, avec un PostgreSQL installé localement :

```bash
psql -U postgres -c "CREATE USER sds WITH PASSWORD 'sds';"
psql -U postgres -c "CREATE DATABASE sds OWNER sds;"
psql -U sds -d sds -f database/init/01_schema.sql
psql -U sds -d sds -f database/init/02_seed.sql
```

### 2. Backend (si pas lancé par Docker)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows  (Linux/macOS : source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env          # puis adapter DATABASE_URL si besoin
uvicorn app.main:app --reload
```

Tests : `python -m pytest`

### 3. Frontend

Nécessite Node.js 18 ou plus récent.

```bash
cd frontend
npm install
npm run dev                      # http://localhost:5173
```

Build de production : `npm run build` (fichiers dans `frontend/dist/`).
En production, définir `VITE_API_URL` (voir `frontend/.env.example`) et ajouter
l'adresse du site dans `CORS_ORIGINS` côté backend.

## Modifier le contenu

- **Projets, équipe, FAQ, pays, divisions, documents** : directement en base
  (ex. `INSERT INTO projects …`), sans toucher au code.
- **Textes fixes** (savoir-faire, méthode, technologies, chiffres) : `frontend/src/content/static.js`.
- **Téléphones et WhatsApp** : `frontend/src/config/site.js`.
- **Consulter les demandes de contact** :
  `SELECT * FROM contact_requests ORDER BY created_at DESC;`
