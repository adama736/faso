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
│   │   ├── core/rate_limit.py  anti-spam (limite de requêtes par IP)
│   │   ├── db/session.py       connexion PostgreSQL
│   │   ├── db/init_db.py       création + remplissage automatique de la base vide
│   │   ├── models/             tables SQLAlchemy
│   │   ├── schemas/            validation des entrées / sorties (Pydantic)
│   │   ├── api/deps.py         protection de l'administration (ADMIN_TOKEN)
│   │   ├── api/routes/         routes HTTP (contenu, contact, admin)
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
│       ├── content/fallback.js contenu de secours si l'API est injoignable
│       ├── services/api.js     client HTTP
│       ├── hooks/              useContent, préférences, effets visuels
│       ├── components/
│       │   ├── common/         Logo, Heading, CopyButton
│       │   ├── layout/         Header, Footer, ScrollExtras
│       │   ├── sections/       une section du site par fichier
│       │   ├── chat/           assistant
│       │   └── admin/          espace d'administration (#/admin)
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
| `POST /api/contact`   | `contact_requests`                      | Formulaire de contact (5 envois / 10 min / IP) |
| `POST /api/chat`      | –                                       | Assistant (30 messages / min / IP) |
| `GET  /api/health`    | –                                       | Vérification API + base |
| `GET  /api/admin/contacts`        | `contact_requests`          | Admin : liste des demandes (`?status=`) |
| `PATCH /api/admin/contacts/{id}`  | `contact_requests`          | Admin : changer le statut |

Documentation interactive de l'API : http://localhost:8000/docs

Le site affiche immédiatement un contenu de secours (`frontend/src/content/fallback.js`),
remplacé par celui de l'API dès qu'il arrive : la vitrine reste complète même si l'API
est en veille ou en panne.

## Espace d'administration

1. Définir `ADMIN_TOKEN` côté backend (une longue chaîne secrète).
2. Ouvrir `http://localhost:5173/#/admin` (ou `https://<site>/#/admin`) et saisir ce jeton.
3. Filtrer les demandes par statut et passer chacune en *En cours* puis *Traité*.

Sans `ADMIN_TOKEN`, les routes `/api/admin/*` répondent 503 (administration désactivée).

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
```

Les tables et le contenu sont créés automatiquement au premier démarrage de l'API
(`AUTO_INIT_DB=true`, scripts de `database/init/`). Pour le faire à la main :
`psql -U sds -d sds -f database/init/01_schema.sql` puis `02_seed.sql`.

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
L'adresse de l'API en production est dans `frontend/.env.production` (`VITE_SDS_API_URL`) ;
l'adresse du site doit figurer dans `CORS_ORIGINS` côté backend.

## Déploiement sur Render

- **Site** (Static Site, déjà en ligne) : `sahel-digital-site.onrender.com`
  (copie identique : `sahel-digital.onrender.com`). Root `frontend`, build `npm ci && npm run build`,
  publication `dist`, réécriture `/*` → `/index.html`.
- **API + base** : `render.yaml` → Dashboard Render → **New → Blueprint** → dépôt `faso`.
  Crée la base `sds-db` et le serveur Python `sahel-digital-api`. La base est remplie
  automatiquement au premier démarrage ; le jeton d'administration est généré
  (visible dans *Environment* du service `sahel-digital-api`).

## Modifier le contenu

- **Projets, équipe, FAQ, pays, divisions, documents** : directement en base
  (ex. `INSERT INTO projects …`), sans toucher au code. Penser à reporter les changements
  durables dans `database/init/02_seed.sql` et `frontend/src/content/fallback.js`.
- **Textes fixes** (savoir-faire, méthode, technologies, chiffres) : `frontend/src/content/static.js`.
- **Téléphones et WhatsApp** : `frontend/src/config/site.js`.
- **Consulter les demandes de contact** : espace d'administration (`#/admin`).
