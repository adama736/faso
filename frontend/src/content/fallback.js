// Contenu de secours, identique à database/init/02_seed.sql.
// Le site l'affiche immédiatement, puis le remplace par les données de l'API dès qu'elles arrivent :
// la vitrine reste complète même si l'API est en veille ou injoignable.
// ⚠ Si vous modifiez 02_seed.sql, reportez la modification ici.

export const FALLBACK = {
  divisions: [
    {
      id: 1, slug: 'technologies', name: 'SDS Technologies', regulatory_note: null,
      services: [
        'Conseil, audit et transformation numérique',
        'Développement logiciel, web, mobile, SaaS, API',
        'Cloud & DevOps : Docker, Kubernetes, CI/CD',
        'Cybersécurité et continuité d’activité',
        'Data, BI et IA générative',
        'Maintenance, supervision et support',
      ],
    },
    {
      id: 2, slug: 'fintech', name: 'SDS FinTech',
      regulatory_note: 'Activités réglementées exercées selon les autorisations applicables, directement ou via des partenaires agréés.',
      services: [
        'Plateformes de paiement : QR Code, carte, mobile',
        'Portefeuilles électroniques sécurisés',
        'Solutions marchands et rapprochement',
        'Intégration Mobile Money et banques par API',
        'Multidevises : FCFA, Euro, USD, Yuan',
        'Orchestration, KYC/KYB, AML/CFT, anti-fraude',
      ],
    },
  ],

  projects: [
    { id: 1, code: 'FP', name: 'FASO PAY', domain: 'Paiements', colors: ['#0F7C78', '#0B1B33'],
      summary: 'Écosystème de services financiers numériques : portefeuille, paiements et intégrations avec les partenaires autorisés.',
      highlights: ['Portefeuille numérique et paiements QR Code', 'Intégration Mobile Money et partenaires bancaires', 'Gestion multidevises selon les accords et autorisations applicables'] },
    { id: 2, code: 'SID', name: 'SID – REGISTRE NATIONAL DES VÉHICULES', domain: 'Administration', colors: ['#C97A06', '#0B1B33'],
      summary: 'Système intégré de gestion et de traçabilité des données liées aux véhicules et aux immatriculations.',
      highlights: ['Gestion des immatriculations et titres', 'Référentiel et suivi des dossiers', 'Tableaux de bord et services numériques'] },
    { id: 3, code: 'PNI', name: 'PNI-BF – IDENTIFICATION UNIQUE', domain: 'Identité', colors: ['#2B5FA8', '#0B1B33'],
      summary: 'Plateforme nationale d’identification unique, pensée en cohérence avec les dispositifs institutionnels existants.',
      highlights: ['Registre et gestion des identités', 'Enrôlement et services d’identification', 'Interopérabilité avec les systèmes autorisés'] },
    { id: 4, code: 'MTB', name: 'MINES TRACE BF', domain: 'Administration', colors: ['#9A6A22', '#0B1B33'],
      summary: 'Solution de traçabilité et de rapprochement des flux miniers, du site d’exploitation à l’exportation.',
      highlights: ['Gestion des acteurs miniers et du transport', 'Traçabilité des flux et rapprochement des données', 'Tableaux de bord et détection d’anomalies'] },
    { id: 5, code: 'GM', name: 'GESTION DES MISSIONS ADMINISTRATIVES', domain: 'Administration', colors: ['#C97A06', '#0B1B33'],
      summary: 'Plateforme de gestion des missions administratives et de suivi des circuits de validation.',
      highlights: ['Suivi des missions de bout en bout', 'Circuits de validation', 'Tableaux de bord institutionnels'] },
    { id: 6, code: 'SC', name: 'PLATEFORME CONSULAIRE ET DIPLOMATIQUE', domain: 'Identité', colors: ['#2B5FA8', '#0B1B33'],
      summary: 'Plateforme diplomatique, consulaire et de lien avec la diaspora.',
      highlights: ['Services consulaires en ligne', 'Suivi des demandes', 'Services numériques à distance'] },
    { id: 7, code: 'ED', name: 'PLATEFORME E-DIASPORA', domain: 'Identité', colors: ['#7A3FA0', '#0B1B33'],
      summary: 'Plateforme numérique de services aux citoyens établis à l’étranger.',
      highlights: ['Inscription et services pour la diaspora', 'Démarches à distance', 'Espace de suivi'] },
    { id: 8, code: 'MT', name: 'PLATEFORME DE MOBILITÉ', domain: 'Mobilité', colors: ['#B5382A', '#0B1B33'],
      summary: 'Plateforme de mobilité, transport et livraison.',
      highlights: ['Transport et livraison', 'Suivi des opérations', 'Paiement intégré selon le périmètre'] },
    { id: 9, code: 'AI', name: 'AFRIPUB AI', domain: 'Technologies', colors: ['#0F7C78', '#2B5FA8'],
      summary: 'Solution SaaS de création de publicités vidéo assistée par intelligence artificielle.',
      highlights: ['Génération de vidéos publicitaires', 'IA générative', 'Offre SaaS'] },
  ],

  countries: [
    { id: 1, name: 'Burkina Faso', description: 'Bureau à Ouagadougou. Pays d’implantation de SDS.', is_headquarters: true },
    { id: 2, name: 'Mali', description: 'Bureau à Bamako. Pays d’implantation de SDS.', is_headquarters: true },
    { id: 3, name: 'Côte d’Ivoire', description: 'Applications : Dabaly Express (livraison) et Ivoire Boutik (e-commerce). Positionnement sur le numérique public et les paiements, sur demande.', is_headquarters: false },
    { id: 4, name: 'Cap-Vert', description: 'Applications : KrioluPay (paiement digital et transfert d’argent) et IlhaMarket (e-commerce).', is_headquarters: false },
    { id: 5, name: 'Comores', description: 'Zone d’intervention. Positionnement sur demande.', is_headquarters: false },
    { id: 6, name: 'Mozambique', description: 'Zone d’intervention. Positionnement sur demande.', is_headquarters: false },
    { id: 7, name: 'Niger', description: 'Zone d’intervention. Positionnement sur demande.', is_headquarters: false },
    { id: 8, name: 'Guinée-Bissau', description: 'Applications : e-Admin GB (services administratifs), IdentiGB (identité numérique) et BissauMarket (commerce en ligne).', is_headquarters: false },
  ],

  team: [
    // ordre de l'organigramme de direction
    { id: 2, full_name: 'Bandé Hamadoum Yidi Gani', role: 'Directeur Exécutif',
      photo_url: '/images/team/bande-hamadoum-yidi-gani.jpg', avatar_url: '/images/team/bande-hamadoum-yidi-gani-avatar.jpg' },
    { id: 1, full_name: 'Adama Coulibaly', role: 'Directeur Général',
      photo_url: '/images/team/adama-coulibaly.jpg', avatar_url: '/images/team/adama-coulibaly-avatar.jpg' },
    { id: 3, full_name: 'Sikirou Cherif', role: 'Directeur Technique',
      photo_url: '/images/team/sikirou-cherif.jpg', avatar_url: '/images/team/sikirou-cherif-avatar.jpg' },
    { id: 6, full_name: 'Idie Ammine Ouedraogo', role: 'Chief Technology Officer (CTO)',
      photo_url: '/images/team/idie-ammine-ouedraogo.jpg', avatar_url: '/images/team/idie-ammine-ouedraogo-avatar.jpg' },
    { id: 4, full_name: 'Darame Bassekou', role: 'Chef Digital (CDO)',
      photo_url: '/images/team/darame-bassekou.jpg', avatar_url: '/images/team/darame-bassekou-avatar.jpg' },
    { id: 5, full_name: 'Malick Traoré', role: 'Responsable des contrats et partenariats',
      photo_url: '/images/team/malick-traore.jpg', avatar_url: '/images/team/malick-traore-avatar.jpg' },
    { id: 7, full_name: 'Warda Mounezero', role: 'Lead Software Engineer',
      photo_url: '/images/team/warda-mounezero.jpg', avatar_url: '/images/team/warda-mounezero-avatar.jpg' },
    { id: 8, full_name: 'Moussa Dembele', role: 'Architecte Logiciel',
      photo_url: '/images/team/moussa-dembele.jpg', avatar_url: '/images/team/moussa-dembele-avatar.jpg' },
  ],

  faq: [
    // Doit rester identique aux questions de database/init/03_updates.sql
    { id: 1, question: 'Quels types de projets SDS accompagne-t-elle ?',
      answer: 'SDS accompagne la digitalisation des services publics (registres, identité, titres, immatriculation, démarches en ligne), les solutions de paiement et de finance numérique (portefeuilles électroniques, paiement mobile, QR Code, interopérabilité), ainsi que le développement d’applications web et mobiles, les infrastructures cloud, la cybersécurité et les projets data et intelligence artificielle.' },
    { id: 2, question: 'SDS intervient-elle auprès des administrations et des banques ?',
      answer: 'Oui. SDS accompagne les administrations, les institutions financières et les entreprises. Pour les services financiers, SDS conçoit et intègre les technologies ; les activités réglementées sont réalisées dans le respect des autorisations applicables, directement ou via des partenaires agréés.' },
    { id: 3, question: 'Comment se déroule un projet de digitalisation ?',
      answer: 'En cinq étapes, validées avec l’institution à chaque passage : le cadrage (besoin, périmètre, cadre réglementaire), la conception (architecture, parcours utilisateurs, sécurité, interopérabilité), le développement (logiciel, mobile, API et intégrations, par sprints), le déploiement (cloud, intégration et déploiement continus, formation des équipes, mise en service), puis l’exploitation (supervision, maintenance et support).' },
    { id: 4, question: 'Quelles technologies SDS utilise-t-elle ?',
      answer: 'Les équipes travaillent notamment avec Java / Spring, Python, Node.js, React et Flutter pour le développement ; PostgreSQL, Oracle, Redis et Kafka pour les données ; Docker, Kubernetes et l’intégration et le déploiement continus (CI/CD) ; ainsi que les environnements cloud AWS, Azure et Google Cloud. Les choix techniques dépendent des contraintes de chaque projet et des systèmes déjà en place.' },
    { id: 5, question: 'Comment obtenir une proposition technique et financière ?',
      answer: 'Présentez votre besoin par le formulaire de contact en précisant le contexte, les objectifs et les délais envisagés, ou écrivez-nous sur WhatsApp ou par téléphone. Après un échange pour préciser le périmètre, l’équipe établit une proposition technique et financière adaptée.' },
    { id: 6, question: 'Comment demander un partenariat avec SDS ?',
      answer: 'Choisissez l’objet « Demande de partenariat » dans le formulaire de contact, en présentant votre organisation et le type de collaboration envisagée. SDS étudie les collaborations avec les acteurs de la finance et du paiement, du cloud et de la technologie, ainsi qu’avec les institutions et les investisseurs.' },
    { id: 7, question: 'SDS peut-elle intégrer des systèmes existants ?',
      answer: 'Oui. L’interopérabilité est prise en compte dès la conception : les nouvelles solutions sont reliées aux systèmes en place par des API, y compris avec les opérateurs Mobile Money et les banques, sous réserve des accords commerciaux, techniques et réglementaires avec chaque établissement.' },
    { id: 8, question: 'Comment contacter les équipes SDS ?',
      answer: 'Par le formulaire de contact de ce site, sur WhatsApp, ou par téléphone : à Ouagadougou au +226 70 26 46 70 ou au +226 76 24 52 72, à Bamako au +223 73 00 88 82.' },
  ],

  // Les publications sont gérées depuis l'espace admin : rien à afficher sans l'API.
  publications: [],

  documents: [
    { id: 1, title: 'Présentation de SDS' },
    { id: 2, title: 'Portfolio de projets' },
    { id: 3, title: 'Références clients' },
    { id: 4, title: 'Informations d’immatriculation' },
  ],
};
