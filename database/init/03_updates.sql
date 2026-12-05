-- =====================================================================
-- Corrections de contenu pour les bases déjà remplies.
-- Exécuté à CHAQUE démarrage de l'API : chaque instruction doit pouvoir
-- être rejouée sans effet de bord (UPDATE ciblés, INSERT … ON CONFLICT DO NOTHING…).
-- =====================================================================

BEGIN;

-- Formulaire de rendez-vous : coordonnées, date souhaitée, type « Rendez-vous »
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS email        VARCHAR(254);
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS phone        VARCHAR(40);
ALTER TABLE contact_requests ADD COLUMN IF NOT EXISTS preferred_at TIMESTAMP;
ALTER TABLE contact_requests DROP CONSTRAINT IF EXISTS contact_requests_request_type_check;
ALTER TABLE contact_requests ADD CONSTRAINT contact_requests_request_type_check
    CHECK (request_type IN ('Rendez-vous', 'Informatique', 'FinTech', 'Partenariat', 'Devis'));

UPDATE team_members SET role = 'Directeur Exécutif'
 WHERE full_name = 'Bandé Hamadoum Yidi Gani' AND role <> 'Directeur Exécutif';

INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Darame Bassekou', 'Chief Digital Officer (CDO)',
       '/images/team/darame-bassekou.jpg', '/images/team/darame-bassekou-avatar.jpg', 4
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Darame Bassekou');

COMMIT;
