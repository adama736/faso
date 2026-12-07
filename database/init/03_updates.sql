-- =====================================================================
-- Corrections de contenu pour les bases déjà remplies.
-- Exécuté à CHAQUE démarrage de l'API : chaque instruction doit pouvoir
-- être rejouée sans effet de bord (UPDATE ciblés, INSERT … ON CONFLICT DO NOTHING…).
-- =====================================================================

BEGIN;

-- Publications (actualités gérées depuis l'espace d'administration)
CREATE TABLE IF NOT EXISTS publications (
    id            SERIAL PRIMARY KEY,
    title         VARCHAR(200) NOT NULL,
    published_on  DATE         NOT NULL,
    summary       TEXT         NOT NULL,
    link_url      VARCHAR(500),
    image_url     VARCHAR(500),
    is_published  BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS ix_publications_date ON publications(published_on DESC);

-- Formulaire de rendez-vous : coordonnées, date souhaitée, type « Rendez-vous »
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS email        VARCHAR(254);
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS phone        VARCHAR(40);
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS preferred_at TIMESTAMP;
-- Objets du formulaire de contact (nouveaux) + anciens objets conservés pour l'historique
ALTER TABLE contact_requests ALTER COLUMN request_type TYPE VARCHAR(60);
ALTER TABLE contact_requests DROP CONSTRAINT IF EXISTS contact_requests_request_type_check;
ALTER TABLE contact_requests ADD CONSTRAINT contact_requests_request_type_check
    CHECK (request_type IN (
        'Demande de partenariat', 'Projet de digitalisation', 'Développement d’une plateforme',
        'Solution FinTech', 'Infrastructure et Cloud', 'Cybersécurité', 'Intelligence artificielle',
        'Demande institutionnelle', 'Prise de rendez-vous', 'Autre demande',
        'Rendez-vous', 'Informatique', 'FinTech', 'Partenariat', 'Devis'));

UPDATE team_members SET role = 'Directeur Exécutif'
 WHERE full_name = 'Bandé Hamadoum Yidi Gani' AND role <> 'Directeur Exécutif';

INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Darame Bassekou', 'Chief Digital Officer (CDO)',
       '/images/team/darame-bassekou.jpg', '/images/team/darame-bassekou-avatar.jpg', 4
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Darame Bassekou');

-- Direction : ordre et intitulés de l'organigramme, ajout de Malick Traoré
UPDATE team_members SET position = 1 WHERE full_name = 'Bandé Hamadoum Yidi Gani' AND position <> 1;
UPDATE team_members SET position = 2 WHERE full_name = 'Adama Coulibaly' AND position <> 2;
UPDATE team_members SET role = 'Directeur Technique'
 WHERE full_name = 'Sikirou Cherif' AND role <> 'Directeur Technique';
UPDATE team_members SET role = 'Chef Digital (CDO)'
 WHERE full_name = 'Darame Bassekou' AND role <> 'Chef Digital (CDO)';
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Malick Traoré', 'Responsable des contrats et partenariats',
       '/images/team/malick-traore.jpg', '/images/team/malick-traore-avatar.jpg', 5
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Malick Traoré');
-- remplace le portrait provisoire (initiales) par la photo
UPDATE team_members
   SET photo_url = '/images/team/malick-traore.jpg', avatar_url = '/images/team/malick-traore-avatar.jpg'
 WHERE full_name = 'Malick Traoré' AND photo_url = '/images/team/malick-traore.svg';

-- Direction : ajout d'Idie Ammine Ouedraogo (CTO) à côté du Directeur Technique
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Idie Ammine Ouedraogo', 'Chief Technology Officer (CTO)',
       '/images/team/idie-ammine-ouedraogo.jpg', '/images/team/idie-ammine-ouedraogo-avatar.jpg', 4
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Idie Ammine Ouedraogo');
UPDATE team_members SET position = 5 WHERE full_name = 'Darame Bassekou' AND position <> 5;
UPDATE team_members SET position = 6 WHERE full_name = 'Malick Traoré' AND position <> 6;

-- Direction : ajout de Warda Mounezero (Lead Software Engineer)
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Warda Mounezero', 'Lead Software Engineer',
       '/images/team/warda-mounezero.jpg', '/images/team/warda-mounezero-avatar.jpg', 7
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Warda Mounezero');

-- Direction : ajout de Moussa Dembele (Architecte Logiciel)
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Moussa Dembele', 'Architecte Logiciel',
       '/images/team/moussa-dembele.jpg', '/images/team/moussa-dembele-avatar.jpg', 8
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Moussa Dembele');

-- Pays : ajout du Niger comme zone d'intervention
INSERT INTO countries (name, description, is_headquarters, position)
VALUES ('Niger', 'Zone d’intervention. Positionnement sur demande.', FALSE, 7)
ON CONFLICT (name) DO NOTHING;

-- Pays : Guinée-Bissau, et applications citées par pays
INSERT INTO countries (name, description, is_headquarters, position)
VALUES ('Guinée-Bissau', 'Applications : e-Admin GB (services administratifs), IdentiGB (identité numérique) et BissauMarket (commerce en ligne).', FALSE, 8)
ON CONFLICT (name) DO NOTHING;
UPDATE countries SET description = 'Applications : Dabaly Express (livraison) et Ivoire Boutik (e-commerce). Positionnement sur le numérique public et les paiements, sur demande.'
 WHERE name = 'Côte d’Ivoire';
UPDATE countries SET description = 'Applications : KrioluPay (paiement digital et transfert d’argent) et IlhaMarket (e-commerce).'
 WHERE name = 'Cap-Vert';

-- Mode maintenance du site public (une seule ligne, id = 1), piloté depuis l'administration
CREATE TABLE IF NOT EXISTS site_status (
    id           INTEGER PRIMARY KEY CHECK (id = 1),
    maintenance  BOOLEAN      NOT NULL DEFAULT FALSE,
    message      VARCHAR(500),
    updated_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
INSERT INTO site_status (id, maintenance) VALUES (1, FALSE) ON CONFLICT (id) DO NOTHING;

COMMIT;
