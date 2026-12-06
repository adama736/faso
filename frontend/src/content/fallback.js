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
    { id: 1, question: 'SDS exerce-t-elle des activités financières réglementées ?',
      answer: 'SDS conçoit et intègre des technologies financières. Les activités réglementées sont réalisées dans le respect des autorisations applicables, directement ou via des partenaires agréés.' },
    { id: 2, question: 'Pouvez-vous intégrer Mobile Money et les banques ?',
      answer: 'Oui, sous réserve des accords commerciaux, techniques et réglementaires avec chaque opérateur ou établissement.' },
    { id: 3, question: 'Comment demander un devis ?',
      answer: 'Utilisez le formulaire de contact, écrivez-nous sur WhatsApp ou appelez-nous en précisant votre type de projet : informatique, FinTech ou partenariat.' },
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
