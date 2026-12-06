// Coordonnées et liens partagés par tout le site.

export const WHATSAPP_NUMBER = '22670264670';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : '');

export const telLink = (phone) => 'tel:' + phone.replace(/\s/g, '');

export const OFFICES = [
  { city: 'Ouagadougou', phones: ['+226 70 26 46 70', '+226 76 24 52 72'] },
  { city: 'Bamako', phones: ['+223 73 00 88 82'] },
];

// dans l'ordre des sections de la page
// Menu principal ; « children » = menu déroulant (sur mobile : liens en retrait)
export const NAV_LINKS = [
  { href: '#expertises', label: 'Expertises', children: [
    { href: '#constructions', label: 'Ce que SDS construit' },
    { href: '#expertises', label: 'Domaines d’intervention' },
    { href: '#solutions', label: 'Solutions par secteur' },
    { href: '#technologies', label: 'Technologies' },
  ] },
  { href: '#vitrine', label: 'Réalisations', children: [
    { href: '#vitrine', label: 'Projets stratégiques' },
    { href: '#applications', label: 'Ils nous font confiance' },
  ] },
  { href: '#divisions', label: 'Nos divisions' },
  { href: '#approche', label: 'Notre approche' },
  { href: '#apropos', label: 'À propos', children: [
    { href: '#apropos', label: 'Qui sommes-nous' },
    { href: '#equipe', label: 'Direction et équipe' },
    { href: '#portfolio', label: 'Présence internationale' },
    { href: '#documents', label: 'Documents' },
  ] },
];

export const PORTFOLIO_MSG = 'Bonjour SDS, je souhaite recevoir votre portfolio de projets.';
