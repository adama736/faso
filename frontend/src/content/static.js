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

// Diaporama « SDS en un coup d'œil » : quatre diapositives, chacune avec son visuel (« visual »).
// Réalisations et pays viennent du contenu du site (API / fallback) : rien n'est inventé ici.
export const SLIDES = [
  {
    tag: 'SDS FinTech', title: 'Paiements et finance numérique', visual: 'wallet',
    text: 'Paiement par QR Code et mobile, portefeuilles électroniques, intégration Mobile Money et banques par API, avec les contrôles de conformité nécessaires.',
    tags: ['Paiements QR Code', 'Mobile Money', 'Portefeuilles électroniques', 'Intégrations bancaires par API', 'KYC / KYB et conformité'],
    cta: { href: '#divisions', label: 'Découvrir la division' },
  },
  {
    tag: 'SDS Technologies', title: 'Ingénierie et transformation numérique', visual: 'stack',
    text: 'Conception et développement de logiciels, d’applications web et mobiles, d’infrastructures cloud sécurisées et de solutions data et d’intelligence artificielle.',
    tags: ['Développement logiciel', 'Applications web et mobiles', 'Cloud et infrastructures', 'Cybersécurité', 'Data et intelligence artificielle'],
    cta: { href: '#technologies', label: 'Voir nos technologies' },
  },
  {
    tag: 'Nos réalisations', title: 'Des plateformes au service des institutions', visual: 'projects',
    text: 'Paiements, identité, administration, mobilité : des projets de digitalisation conçus avec chaque institution.',
    cta: { href: '#vitrine', label: 'Voir tous les projets' },
  },
  {
    tag: 'Présence internationale', title: 'Ancrés au Sahel, présents en Afrique', visual: 'countries',
    text: 'Des bureaux à Ouagadougou et à Bamako, et des applications ou zones d’intervention dans plusieurs pays d’Afrique.',
    cta: { href: '#portfolio', label: 'Voir nos implantations' },
  },
];

// Section « SDS en chiffres » : uniquement des chiffres vérifiés, ne pas en ajouter sans source.
export const STATS = [
  { n: 20, label: 'Ingénieurs spécialisés', detail: 'Chacun avec une spécialité' },
  { n: 2, label: 'Bureaux', detail: 'Ouagadougou et Bamako' },
  { n: 2, label: 'Divisions', detail: 'Technologies et FinTech' },
  { n: 4, label: 'Devises gérées', detail: 'FCFA, EUR, USD et CNY' },
];

export const STEPS = [
  { title: 'Cadrage', text: 'Besoin, périmètre, cadre réglementaire et procédures applicables.' },
  { title: 'Conception', text: 'Architecture, parcours utilisateurs, sécurité et interopérabilité.' },
  { title: 'Développement', text: 'Logiciel, mobile, API et intégrations par sprints.' },
  { title: 'Déploiement', text: 'Cloud, CI/CD, formation des équipes et mise en service.' },
  { title: 'Exploitation', text: 'Supervision, maintenance et support dans la durée.' },
];

// Section « Solutions par secteur » : quatre catégories d'acteurs accompagnés
export const SECTORS = [
  { icon: 'public', title: 'Secteur public et administrations',
    text: 'Modernisation des systèmes d’information et des services numériques aux citoyens.',
    items: ['Transformation numérique des administrations', 'Modernisation des systèmes d’information', 'Digitalisation des services publics', 'Gestion des plateformes institutionnelles'] },
  { icon: 'finance', title: 'Banques et institutions financières',
    text: 'Paiements, portefeuilles, intégration API et conformité.',
    items: ['Solutions fintech', 'Systèmes de paiement numérique', 'Intégration des services financiers', 'Interopérabilité des systèmes', 'Solutions KYC / AML'] },
  { icon: 'business', title: 'Entreprises et groupes privés',
    text: 'Logiciels métiers, plateformes digitales, data et cloud.',
    items: ['Logiciels métiers', 'Plateformes digitales', 'Intelligence artificielle et automatisation', 'Data et Business Intelligence', 'Infrastructures cloud'] },
  { icon: 'network', title: 'Organisations et institutions',
    text: 'Plateformes, applications mobiles et infrastructures sécurisées.',
    items: ['Plateformes numériques', 'Systèmes de gestion', 'Applications mobiles', 'Solutions de cybersécurité', 'Interconnexion des systèmes'] },
];

// Engagements et principes de gouvernance
export const PRINCIPLES = [
  { icon: 'compliance', title: 'Conformité réglementaire',
    text: 'Respect des réglementations, des cadres juridiques et des procédures applicables.' },
  { icon: 'security', title: 'Sécurité et confidentialité',
    text: 'Protection des données, sécurisation des systèmes et continuité des services.' },
  { icon: 'interop', title: 'Interopérabilité',
    text: 'Intégration des plateformes, banques, opérateurs et systèmes existants.' },
  { icon: 'governance', title: 'Transparence et gouvernance',
    text: 'Traçabilité, suivi des projets, documentation et pilotage partagé avec les institutions concernées.' },
];

// Uniquement les technologies déjà annoncées par SDS : en ajouter une seulement si elle est réellement maîtrisée.
// « caps » : ce que SDS fait dans le domaine (capacités), « items » : technologies associées, les principales en premier.
// ISO 27001 : référentiel de bonnes pratiques suivi, PAS une certification (ne pas écrire « certifié » sans preuve).
export const TECH_GROUPS = [
  { icon: 'cloud', title: 'Cloud & infrastructures', text: 'Hébergement des plateformes, environnements serveurs et haute disponibilité.',
    caps: ['Concevoir des architectures numériques', 'Exploiter les infrastructures'],
    items: ['AWS', 'Azure', 'Google Cloud', 'Linux'] },
  { icon: 'code', title: 'Ingénierie logicielle & API', text: 'Applications web et mobiles, systèmes métiers et interopérabilité.',
    caps: ['Développer des applications et plateformes', 'Intégrer des systèmes et des API'],
    items: ['Java / Spring', 'Python', 'React', 'API REST', 'Node.js', 'Flutter'] },
  { icon: 'data', title: 'Data & intelligence artificielle', text: 'Gestion des données, analyse décisionnelle et automatisation intelligente.',
    caps: ['Analyser et valoriser les données', 'Automatiser avec l’IA générative'],
    items: ['PostgreSQL', 'Kafka', 'BI & Data', 'IA générative', 'Oracle', 'Redis'] },
  { icon: 'finance', title: 'FinTech & conformité', text: 'Paiements numériques, identité, transactions et conformité.',
    caps: ['Intégrer les paiements numériques', 'Appliquer les contrôles KYC / AML'],
    items: ['Mobile Money', 'QR Code', 'KYC / KYB', 'AML / CFT', 'Anti-fraude'] },
  { icon: 'shield', title: 'Cybersécurité', text: 'Protection des systèmes, gestion des accès et sécurité des données.',
    caps: ['Sécuriser les environnements', 'Gérer les identités et les accès'],
    items: ['Keycloak', 'Chiffrement', 'Zero Trust', 'Référentiel ISO 27001'] },
  { icon: 'devops', title: 'DevOps & automatisation', text: 'Conteneurs, intégration et déploiement continus, orchestration.',
    caps: ['Automatiser les déploiements', 'Automatiser les processus'],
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
