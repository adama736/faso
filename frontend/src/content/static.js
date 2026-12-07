// Contenu éditorial fixe du site.
// Le contenu « catalogue » (projets, divisions, pays, équipe, FAQ, documents)
// vient de l'API / PostgreSQL ; ici ne figurent que les textes de mise en page.

export const TICKER_WORDS = [
  'Cybersécurité', 'Data et intelligence artificielle', 'KYC / AML', 'Multidevises', 'Administration digitale',
  'Paiements', 'Identité numérique', 'Mobile Money', 'Cloud et DevOps',
];

// Ligne sous les boutons de l'accueil
export const REACH = [
  { text: 'Ancrés au Sahel', strong: true },
  { text: 'Ouverts à l’Afrique et à l’international' },
];

// Offres proposées pour l'Europe : ce sont des offres, pas des réalisations.
// Ne garder que celles que SDS peut livrer ; remplacer par un projet réel dès qu'il y en a un.
export const EUROPE_OFFERS = [
  { title: 'Portail de services en ligne',
    text: 'Démarches, suivi des dossiers et prise de rendez-vous pour des organisations et des représentations.' },
  { title: 'Passerelle de paiement et de transfert',
    text: 'Intégration avec des prestataires de paiement agréés, avec suivi et traçabilité des opérations.' },
  { title: 'Gestion des identités et des accès',
    text: 'Authentification forte, gestion des rôles et journal des accès.' },
];

export const BUILDS = [
  { icon: '⌂', variant: '', title: 'Plateformes nationales pour l’État', text: 'Registres, identité, titres, immatriculation et services publics digitaux.' },
  { icon: '▣', variant: 'teal', title: 'Paiements et finance numérique', text: 'Portefeuilles, cartes virtuelles, paiement mobile et interopérabilité.' },
  { icon: '☁', variant: 'blue', title: 'Cloud, sécurité et data', text: 'Infrastructures cloud, cybersécurité, protection des données et valorisation de la donnée.' },
  { icon: '▱', variant: 'violet', title: 'Ingénierie et expertise', text: 'Conception, intégration, déploiement et exploitation de solutions à grande échelle.' },
];

export const EXPERTISES = [
  { icon: '▱', title: 'Digitalisation & e-Gouvernement', text: 'Plateformes et services numériques pour les administrations.' },
  { icon: '▤', title: 'Solutions FinTech & Paiements', text: 'Portefeuilles électroniques, cartes virtuelles, paiements et interopérabilité.' },
  { icon: '〈/〉', title: 'Développement d’applications', text: 'Applications web, mobiles et plateformes métiers sur mesure.' },
  { icon: '☁', title: 'Infrastructure & Cloud', text: 'Hébergement, haute disponibilité, intégration et exploitation de systèmes.' },
  { icon: '♢', title: 'Cybersécurité & Conformité', text: 'Sécurisation des données, gestion des accès et conformité réglementaire.' },
];

export const SLIDES = [
  {
    tag: 'Administration', title: 'Des plateformes nationales pour l’État', colors: ['#0B1B33', '#1d4b8f'],
    text: 'Missions administratives, services consulaires, e-diaspora, identité numérique : des services publics cadrés avec chaque institution.',
    cta: { href: '#vitrine', label: 'Voir les projets' },
    points: ['Gestion des missions administratives', 'Services consulaires en ligne', 'E-diaspora et identité numérique', 'Mobilité, transport et livraison'],
  },
  {
    tag: 'SDS FinTech', title: 'Paiements et finance numérique', colors: ['#0B5C58', '#0B1B33'],
    text: 'Paiement par QR Code, carte et mobile, portefeuilles électroniques, intégration Mobile Money et banques par API.',
    cta: { href: '#divisions', label: 'Découvrir la division' },
    points: ['QR Code, carte et mobile', 'Mobile Money et banques par API', 'FCFA, Euro, USD, Yuan', 'KYC / KYB, AML / CFT, anti-fraude'],
  },
  {
    tag: 'SDS Technologies', title: 'Cloud, sécurité et data', colors: ['#1d4b8f', '#0B1B33'],
    text: 'Docker, Kubernetes, CI/CD, authentification Keycloak, ISO 27001, BI et IA générative, selon les contraintes de chaque client.',
    cta: { href: '#technologies', label: 'Voir la pile technique' },
    points: ['Cloud et DevOps', 'Cybersécurité et continuité d’activité', 'Data et BI', 'IA générative'],
  },
  {
    tag: 'Équipe', title: '20 ingénieurs, 20 spécialités', colors: ['#7a4a00', '#0B1B33'],
    text: 'Une équipe pluridisciplinaire, installée à Ouagadougou et Bamako, au service des administrations et des entreprises.',
    cta: { href: '#equipe', label: 'Rencontrer l’équipe' },
    showTeam: true,
  },
];

export const STATS = [
  { n: 20, label: 'ingénieurs, chacun avec une spécialité' },
  { n: 2, label: 'bureaux : Ouagadougou et Bamako' },
  { n: 2, label: 'divisions : Technologies et FinTech' },
  { n: 4, label: 'devises gérées : FCFA, Euro, USD, Yuan' },
];

export const STEPS = [
  { title: 'Cadrage', text: 'Besoin, périmètre, cadre réglementaire et procédures applicables.' },
  { title: 'Conception', text: 'Architecture, parcours utilisateurs, sécurité et interopérabilité.' },
  { title: 'Développement', text: 'Logiciel, mobile, API et intégrations par sprints.' },
  { title: 'Déploiement', text: 'Cloud, CI/CD, formation des équipes et mise en service.' },
  { title: 'Exploitation', text: 'Supervision, maintenance et support dans la durée.' },
];

export const SECTORS = [
  { title: 'Administrations', text: 'Modernisation des systèmes d’information et des services numériques aux citoyens.' },
  { title: 'Banques et établissements financiers', text: 'Paiements, portefeuilles, intégration API, conformité KYC/AML.' },
  { title: 'Entreprises', text: 'Logiciels métiers, solutions marchands, data et BI.' },
  { title: 'Organisations', text: 'Plateformes, applications mobiles et infrastructures sécurisées.' },
];

export const PRINCIPLES = [
  { title: 'Conformité', text: 'Réglementation et commande publique applicables.' },
  { title: 'Sécurité', text: 'Protection des données et continuité d’activité.' },
  { title: 'Interopérabilité', text: 'Intégration avec banques, opérateurs et systèmes existants.' },
  { title: 'Transparence', text: 'Pilotage partagé avec l’institution concernée.' },
];

// Uniquement les technologies déjà annoncées par SDS : en ajouter une seulement si elle est réellement maîtrisée.
export const TECH_GROUPS = [
  { icon: 'cloud', title: 'Cloud & infrastructure', text: 'Hébergement des plateformes et environnements serveurs.',
    items: ['AWS', 'Azure', 'Google Cloud', 'Linux'] },
  { icon: 'code', title: 'Développement & API', text: 'Applications web, mobiles, systèmes métiers et interopérabilité.',
    items: ['Java / Spring', 'Python', 'Node.js', 'React', 'Flutter', 'API REST'] },
  { icon: 'data', title: 'Data & intelligence artificielle', text: 'Gestion des données, analyse décisionnelle et automatisation intelligente.',
    items: ['PostgreSQL', 'Oracle', 'Redis', 'Kafka', 'BI & Data', 'IA générative'] },
  { icon: 'finance', title: 'Finance & conformité', text: 'Paiements numériques, identité, transactions et conformité.',
    items: ['Mobile Money', 'QR Code', 'KYC / KYB', 'AML / CFT', 'Anti-fraude'] },
  { icon: 'shield', title: 'Cybersécurité', text: 'Protection des systèmes, gestion des accès et sécurité des données.',
    items: ['Keycloak', 'Référentiel ISO 27001', 'Chiffrement', 'Zero Trust'] },
  { icon: 'devops', title: 'DevOps & automatisation', text: 'Conteneurs, intégration et déploiement continus, orchestration.',
    items: ['Docker', 'Kubernetes', 'CI/CD'] },
];

// Types de partenaires (pas de noms de sociétés tant qu'aucun partenariat n'est signé et publiable)
export const PARTNER_GROUPS = [
  { icon: '◈', title: 'Finance et paiement', text: 'Pour intégrer paiements, comptes et transferts',
    items: ['Banques', 'Établissements de paiement', 'Opérateurs Mobile Money', 'Agrégateurs'] },
  { icon: '☁', title: 'Cloud et technologie', text: 'Pour héberger et sécuriser les plateformes',
    items: ['AWS', 'Microsoft Azure', 'Google Cloud'] },
  { icon: '⌂', title: 'Institutions et financement', text: 'Pour porter et financer les projets',
    items: ['Institutions publiques', 'Investisseurs'] },
];

export const CHAT_SUGGESTIONS =['Vos services', 'Projets réalisés', 'Demander un devis', 'Contacter SDS'];
