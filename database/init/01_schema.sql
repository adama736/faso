-- =====================================================================
-- Sahel Digital Système (SDS) – schéma PostgreSQL
-- Exécuté automatiquement par le conteneur postgres (docker-entrypoint-initdb.d)
-- ou manuellement : psql -U sds -d sds -f 01_schema.sql
-- =====================================================================

BEGIN;

-- ---------- Contenu du site ----------

CREATE TABLE divisions (
    id               SERIAL PRIMARY KEY,
    slug             VARCHAR(50)  NOT NULL UNIQUE,
    name             VARCHAR(120) NOT NULL,
    regulatory_note  TEXT,
    position         SMALLINT     NOT NULL DEFAULT 0
);

CREATE TABLE division_services (
    id           SERIAL PRIMARY KEY,
    division_id  INTEGER      NOT NULL REFERENCES divisions(id) ON DELETE CASCADE,
    label        VARCHAR(200) NOT NULL,
    position     SMALLINT     NOT NULL DEFAULT 0
);
CREATE INDEX ix_division_services_division ON division_services(division_id);

CREATE TABLE projects (
    id            SERIAL PRIMARY KEY,
    code          VARCHAR(10)  NOT NULL UNIQUE,      -- sigle affiché sur la carte (FP, SID…)
    name          VARCHAR(200) NOT NULL,
    domain        VARCHAR(60)  NOT NULL,             -- Paiements, Administration, Identité…
    summary       TEXT         NOT NULL,
    color_from    CHAR(7)      NOT NULL,             -- dégradé de la vignette (#RRGGBB)
    color_to      CHAR(7)      NOT NULL,
    is_published  BOOLEAN      NOT NULL DEFAULT TRUE,
    position      SMALLINT     NOT NULL DEFAULT 0
);
CREATE INDEX ix_projects_domain ON projects(domain);

CREATE TABLE project_highlights (
    id          SERIAL PRIMARY KEY,
    project_id  INTEGER      NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    label       VARCHAR(200) NOT NULL,
    position    SMALLINT     NOT NULL DEFAULT 0
);
CREATE INDEX ix_project_highlights_project ON project_highlights(project_id);

CREATE TABLE countries (
    id               SERIAL PRIMARY KEY,
    name             VARCHAR(80) NOT NULL UNIQUE,
    description      TEXT        NOT NULL,
    is_headquarters  BOOLEAN     NOT NULL DEFAULT FALSE,
    position         SMALLINT    NOT NULL DEFAULT 0
);

CREATE TABLE team_members (
    id          SERIAL PRIMARY KEY,
    full_name   VARCHAR(120) NOT NULL,
    role        VARCHAR(120) NOT NULL,
    photo_url   VARCHAR(255),          -- portrait 400x500 (diaporama)
    avatar_url  VARCHAR(255),          -- vignette carrée (section équipe)
    position    SMALLINT     NOT NULL DEFAULT 0
);

CREATE TABLE faq_items (
    id        SERIAL PRIMARY KEY,
    question  VARCHAR(300) NOT NULL,
    answer    TEXT         NOT NULL,
    position  SMALLINT     NOT NULL DEFAULT 0
);

CREATE TABLE documents (
    id        SERIAL PRIMARY KEY,
    title     VARCHAR(150) NOT NULL,
    position  SMALLINT     NOT NULL DEFAULT 0
);

CREATE TABLE publications (
    id            SERIAL PRIMARY KEY,
    kind          VARCHAR(10)  NOT NULL DEFAULT 'annonce' CHECK (kind IN ('annonce', 'video', 'image')),
    title         VARCHAR(200) NOT NULL,
    published_on  DATE         NOT NULL,
    summary       TEXT         NOT NULL,
    link_url      VARCHAR(500),
    image_url     VARCHAR(500),
    video_url     VARCHAR(500),
    is_published  BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX ix_publications_date ON publications(published_on DESC);

-- ---------- Demandes entrantes ----------

CREATE TABLE contact_requests (
    id            SERIAL PRIMARY KEY,
    full_name     VARCHAR(120) NOT NULL,
    organization  VARCHAR(160),
    email         VARCHAR(254),
    phone         VARCHAR(40),
    request_type  VARCHAR(60)  NOT NULL
        CONSTRAINT contact_requests_request_type_check
        CHECK (request_type IN (
            'Demande de partenariat', 'Projet de digitalisation', 'Développement d’une plateforme',
            'Solution FinTech', 'Infrastructure et Cloud', 'Cybersécurité', 'Intelligence artificielle',
            'Demande institutionnelle', 'Prise de rendez-vous', 'Autre demande',
            'Rendez-vous', 'Informatique', 'FinTech', 'Partenariat', 'Devis')),
    preferred_at  TIMESTAMP,                -- date et heure souhaitées (heure locale du visiteur)
    message       TEXT         NOT NULL,
    status        VARCHAR(20)  NOT NULL DEFAULT 'nouveau'
        CHECK (status IN ('nouveau', 'en_cours', 'traite')),
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX ix_contact_requests_created ON contact_requests(created_at DESC);

COMMIT;
