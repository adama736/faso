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
-- Types de publication : annonce, vidéo, image (les publications existantes deviennent des annonces)
ALTER TABLE publications ADD COLUMN IF NOT EXISTS kind      VARCHAR(10) NOT NULL DEFAULT 'annonce';
ALTER TABLE publications ADD COLUMN IF NOT EXISTS video_url VARCHAR(500);
ALTER TABLE publications DROP CONSTRAINT IF EXISTS publications_kind_check;
ALTER TABLE publications ADD CONSTRAINT publications_kind_check CHECK (kind IN ('annonce', 'video', 'image'));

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
SELECT 'Darame Bassekou', 'Data Scientist',
       '/images/team/darame-bassekou.jpg', '/images/team/darame-bassekou-avatar.jpg', 4
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Darame Bassekou');

-- Direction : ordre et intitulés de l'organigramme, ajout de Malick Traoré
UPDATE team_members SET position = 1 WHERE full_name = 'Bandé Hamadoum Yidi Gani' AND position <> 1;
UPDATE team_members SET position = 2 WHERE full_name = 'Adama Coulibaly' AND position <> 2;
UPDATE team_members SET role = 'Directeur Technique'
 WHERE full_name = 'Sikirou Cherif' AND role <> 'Directeur Technique';
UPDATE team_members SET role = 'Data Scientist'
 WHERE full_name = 'Darame Bassekou' AND role <> 'Data Scientist';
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

-- Direction : ajout de Warda Mounezero (Ingénieur FinTech)
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Warda Mounezero', 'Ingénieur FinTech',
       '/images/team/warda-mounezero.jpg', '/images/team/warda-mounezero-avatar.jpg', 7
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Warda Mounezero');
UPDATE team_members SET role = 'Ingénieur FinTech'
 WHERE full_name = 'Warda Mounezero' AND role <> 'Ingénieur FinTech';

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

-- Division Technologies : les outils sont détaillés dans la section Technologies, pas ici
UPDATE division_services SET label = 'Cloud & DevOps'
 WHERE label = 'Cloud & DevOps : Docker, Kubernetes, CI/CD';

-- FAQ : nouvelles questions (administrations, banques, entreprises, partenaires).
-- Les trois anciennes questions sont retirées ; leur contenu est repris dans les nouvelles réponses.
DELETE FROM faq_items WHERE question IN (
    'SDS exerce-t-elle des activités financières réglementées ?',
    'Pouvez-vous intégrer Mobile Money et les banques ?',
    'Comment demander un devis ?');
INSERT INTO faq_items (question, answer, position)
SELECT v.question, v.answer, v.position FROM (VALUES
  ('Quels types de projets SDS accompagne-t-elle ?',
   'SDS accompagne la digitalisation des services publics (registres, identité, titres, immatriculation, démarches en ligne), les solutions de paiement et de finance numérique (portefeuilles électroniques, paiement mobile, QR Code, interopérabilité), ainsi que le développement d’applications web et mobiles, les infrastructures cloud, la cybersécurité et les projets data et intelligence artificielle.', 1),
  ('SDS intervient-elle auprès des administrations et des banques ?',
   'Oui. SDS accompagne les administrations, les institutions financières et les entreprises. Pour les services financiers, SDS conçoit et intègre les technologies ; les activités réglementées sont réalisées dans le respect des autorisations applicables, directement ou via des partenaires agréés.', 2),
  ('Comment se déroule un projet de digitalisation ?',
   'En cinq étapes, validées avec l’institution à chaque passage : le cadrage (besoin, périmètre, cadre réglementaire), la conception (architecture, parcours utilisateurs, sécurité, interopérabilité), le développement (logiciel, mobile, API et intégrations, par sprints), le déploiement (cloud, intégration et déploiement continus, formation des équipes, mise en service), puis l’exploitation (supervision, maintenance et support).', 3),
  ('Quelles technologies SDS utilise-t-elle ?',
   'Les équipes travaillent notamment avec Java / Spring, Python, Node.js, React et Flutter pour le développement ; PostgreSQL, Oracle, Redis et Kafka pour les données ; Docker, Kubernetes et l’intégration et le déploiement continus (CI/CD) ; ainsi que les environnements cloud AWS, Azure et Google Cloud. Les choix techniques dépendent des contraintes de chaque projet et des systèmes déjà en place.', 4),
  ('Comment obtenir une proposition technique et financière ?',
   'Présentez votre besoin par le formulaire de contact en précisant le contexte, les objectifs et les délais envisagés, ou écrivez-nous sur WhatsApp ou par téléphone. Après un échange pour préciser le périmètre, l’équipe établit une proposition technique et financière adaptée.', 5),
  ('Comment demander un partenariat avec SDS ?',
   'Choisissez l’objet « Demande de partenariat » dans le formulaire de contact, en présentant votre organisation et le type de collaboration envisagée. SDS étudie les collaborations avec les acteurs de la finance et du paiement, du cloud et de la technologie, ainsi qu’avec les institutions et les investisseurs.', 6),
  ('SDS peut-elle intégrer des systèmes existants ?',
   'Oui. L’interopérabilité est prise en compte dès la conception : les nouvelles solutions sont reliées aux systèmes en place par des API, y compris avec les opérateurs Mobile Money et les banques, sous réserve des accords commerciaux, techniques et réglementaires avec chaque établissement.', 7),
  ('Comment contacter les équipes SDS ?',
   'Par le formulaire de contact de ce site, sur WhatsApp, ou par téléphone : à Ouagadougou au +226 70 26 46 70 ou au +226 76 24 52 72, à Bamako au +223 73 00 88 82.', 8)
) AS v(question, answer, position)
WHERE NOT EXISTS (SELECT 1 FROM faq_items f WHERE f.question = v.question);

COMMIT;
