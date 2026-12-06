-- =====================================================================
-- Données initiales, reprises du site vitrine d'origine
-- =====================================================================

BEGIN;

-- ---------- Divisions ----------
INSERT INTO divisions (id, slug, name, regulatory_note, position) VALUES
  (1, 'technologies', 'SDS Technologies', NULL, 1),
  (2, 'fintech', 'SDS FinTech',
     'Activités réglementées exercées selon les autorisations applicables, directement ou via des partenaires agréés.', 2);

INSERT INTO division_services (division_id, label, position) VALUES
  (1, 'Conseil, audit et transformation numérique', 1),
  (1, 'Développement logiciel, web, mobile, SaaS, API', 2),
  (1, 'Cloud & DevOps : Docker, Kubernetes, CI/CD', 3),
  (1, 'Cybersécurité et continuité d’activité', 4),
  (1, 'Data, BI et IA générative', 5),
  (1, 'Maintenance, supervision et support', 6),
  (2, 'Plateformes de paiement : QR Code, carte, mobile', 1),
  (2, 'Portefeuilles électroniques sécurisés', 2),
  (2, 'Solutions marchands et rapprochement', 3),
  (2, 'Intégration Mobile Money et banques par API', 4),
  (2, 'Multidevises : FCFA, Euro, USD, Yuan', 5),
  (2, 'Orchestration, KYC/KYB, AML/CFT, anti-fraude', 6);

-- ---------- Projets ----------
INSERT INTO projects (id, code, name, domain, summary, color_from, color_to, position) VALUES
  (1, 'FP',  'FASO PAY', 'Paiements',
     'Écosystème de services financiers numériques : portefeuille, paiements et intégrations avec les partenaires autorisés.', '#0F7C78', '#0B1B33', 1),
  (2, 'SID', 'SID – REGISTRE NATIONAL DES VÉHICULES', 'Administration',
     'Système intégré de gestion et de traçabilité des données liées aux véhicules et aux immatriculations.', '#C97A06', '#0B1B33', 2),
  (3, 'PNI', 'PNI-BF – IDENTIFICATION UNIQUE', 'Identité',
     'Plateforme nationale d’identification unique, pensée en cohérence avec les dispositifs institutionnels existants.', '#2B5FA8', '#0B1B33', 3),
  (4, 'MTB', 'MINES TRACE BF', 'Administration',
     'Solution de traçabilité et de rapprochement des flux miniers, du site d’exploitation à l’exportation.', '#9A6A22', '#0B1B33', 4),
  (5, 'GM',  'GESTION DES MISSIONS ADMINISTRATIVES', 'Administration',
     'Plateforme de gestion des missions administratives et de suivi des circuits de validation.', '#C97A06', '#0B1B33', 5),
  (6, 'SC',  'PLATEFORME CONSULAIRE ET DIPLOMATIQUE', 'Identité',
     'Plateforme diplomatique, consulaire et de lien avec la diaspora.', '#2B5FA8', '#0B1B33', 6),
  (7, 'ED',  'PLATEFORME E-DIASPORA', 'Identité',
     'Plateforme numérique de services aux citoyens établis à l’étranger.', '#7A3FA0', '#0B1B33', 7),
  (8, 'MT',  'PLATEFORME DE MOBILITÉ', 'Mobilité',
     'Plateforme de mobilité, transport et livraison.', '#B5382A', '#0B1B33', 8),
  (9, 'AI',  'AFRIPUB AI', 'Technologies',
     'Solution SaaS de création de publicités vidéo assistée par intelligence artificielle.', '#0F7C78', '#2B5FA8', 9);

INSERT INTO project_highlights (project_id, label, position) VALUES
  (1, 'Portefeuille numérique et paiements QR Code', 1),
  (1, 'Intégration Mobile Money et partenaires bancaires', 2),
  (1, 'Gestion multidevises selon les accords et autorisations applicables', 3),
  (2, 'Gestion des immatriculations et titres', 1),
  (2, 'Référentiel et suivi des dossiers', 2),
  (2, 'Tableaux de bord et services numériques', 3),
  (3, 'Registre et gestion des identités', 1),
  (3, 'Enrôlement et services d’identification', 2),
  (3, 'Interopérabilité avec les systèmes autorisés', 3),
  (4, 'Gestion des acteurs miniers et du transport', 1),
  (4, 'Traçabilité des flux et rapprochement des données', 2),
  (4, 'Tableaux de bord et détection d’anomalies', 3),
  (5, 'Suivi des missions de bout en bout', 1),
  (5, 'Circuits de validation', 2),
  (5, 'Tableaux de bord institutionnels', 3),
  (6, 'Services consulaires en ligne', 1),
  (6, 'Suivi des demandes', 2),
  (6, 'Services numériques à distance', 3),
  (7, 'Inscription et services pour la diaspora', 1),
  (7, 'Démarches à distance', 2),
  (7, 'Espace de suivi', 3),
  (8, 'Transport et livraison', 1),
  (8, 'Suivi des opérations', 2),
  (8, 'Paiement intégré selon le périmètre', 3),
  (9, 'Génération de vidéos publicitaires', 1),
  (9, 'IA générative', 2),
  (9, 'Offre SaaS', 3);

-- ---------- Pays ----------
INSERT INTO countries (name, description, is_headquarters, position) VALUES
  ('Burkina Faso',  'Bureau à Ouagadougou. Pays d’implantation de SDS.', TRUE, 1),
  ('Mali',          'Bureau à Bamako. Pays d’implantation de SDS.', TRUE, 2),
  ('Côte d’Ivoire', 'Zone d’intervention. Positionnement sur le numérique public et les paiements, sur demande.', FALSE, 3),
  ('Cap-Vert',      'Zone d’intervention. Positionnement sur demande.', FALSE, 4),
  ('Comores',       'Zone d’intervention. Positionnement sur demande.', FALSE, 5),
  ('Mozambique',    'Zone d’intervention. Positionnement sur demande.', FALSE, 6),
  ('Niger',         'Zone d’intervention. Positionnement sur demande.', FALSE, 7);

-- ---------- Équipe de direction ----------
INSERT INTO team_members (full_name, role, photo_url, avatar_url, position) VALUES
  ('Bandé Hamadoum Yidi Gani', 'Directeur Exécutif',
     '/images/team/bande-hamadoum-yidi-gani.jpg', '/images/team/bande-hamadoum-yidi-gani-avatar.jpg', 1),
  ('Adama Coulibaly', 'Directeur Général',
     '/images/team/adama-coulibaly.jpg', '/images/team/adama-coulibaly-avatar.jpg', 2),
  ('Sikirou Cherif', 'Directeur Technique',
     '/images/team/sikirou-cherif.jpg', '/images/team/sikirou-cherif-avatar.jpg', 3),
  ('Idie Ammine Ouedraogo', 'Chief Technology Officer (CTO)',
     '/images/team/idie-ammine-ouedraogo.jpg', '/images/team/idie-ammine-ouedraogo-avatar.jpg', 4),
  ('Darame Bassekou', 'Chef Digital (CDO)',
     '/images/team/darame-bassekou.jpg', '/images/team/darame-bassekou-avatar.jpg', 5),
  ('Malick Traoré', 'Responsable des contrats et partenariats',
     '/images/team/malick-traore.jpg', '/images/team/malick-traore-avatar.jpg', 6),
  ('Warda Mounezero', 'Lead Software Engineer',
     '/images/team/warda-mounezero.jpg', '/images/team/warda-mounezero-avatar.jpg', 7),
  ('Moussa Dembele', 'Architecte Logiciel',
     '/images/team/moussa-dembele.jpg', '/images/team/moussa-dembele-avatar.jpg', 8);

-- ---------- FAQ ----------
INSERT INTO faq_items (question, answer, position) VALUES
  ('SDS exerce-t-elle des activités financières réglementées ?',
   'SDS conçoit et intègre des technologies financières. Les activités réglementées sont réalisées dans le respect des autorisations applicables, directement ou via des partenaires agréés.', 1),
  ('Pouvez-vous intégrer Mobile Money et les banques ?',
   'Oui, sous réserve des accords commerciaux, techniques et réglementaires avec chaque opérateur ou établissement.', 2),
  ('Comment demander un devis ?',
   'Utilisez le formulaire de contact, écrivez-nous sur WhatsApp ou appelez-nous en précisant votre type de projet : informatique, FinTech ou partenariat.', 3);

-- ---------- Documents disponibles sur demande ----------
INSERT INTO documents (title, position) VALUES
  ('Présentation de SDS', 1),
  ('Portfolio de projets', 2),
  ('Références clients', 3),
  ('Informations d’immatriculation', 4);

-- Les id explicites ci-dessus : on recale les séquences.
SELECT setval('divisions_id_seq', (SELECT MAX(id) FROM divisions));
SELECT setval('projects_id_seq',  (SELECT MAX(id) FROM projects));

COMMIT;
