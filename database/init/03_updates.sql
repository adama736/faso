-- =====================================================================
-- Corrections de contenu pour les bases déjà remplies.
-- Exécuté à CHAQUE démarrage de l'API : chaque instruction doit pouvoir
-- être rejouée sans effet de bord (UPDATE ciblés, INSERT … ON CONFLICT DO NOTHING…).
-- =====================================================================

BEGIN;

UPDATE team_members SET role = 'Directeur Exécutif'
 WHERE full_name = 'Bandé Hamadoum Yidi Gani' AND role <> 'Directeur Exécutif';

INSERT INTO team_members (full_name, role, photo_url, avatar_url, position)
SELECT 'Darame Bassekou', 'Chief Digital Officer (CDO)',
       '/images/team/darame-bassekou.jpg', '/images/team/darame-bassekou-avatar.jpg', 4
 WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE full_name = 'Darame Bassekou');

COMMIT;
