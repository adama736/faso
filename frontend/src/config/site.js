// Coordonnées et liens partagés par tout le site.

export const WHATSAPP_NUMBER = '22670264670';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : '');

export const telLink = (phone) => 'tel:' + phone.replace(/\s/g, '');

export const OFFICES = [
  { city: 'Ouagadougou', phones: ['+226 70 26 46 70', '+226 76 24 52 72'] },
  { city: 'Bamako', phones: ['+223 73 00 88 82'] },
];

export const NAV_LINKS = [
  { href: '#vitrine', label: 'Projets' },
  { href: '#divisions', label: 'Divisions' },
  { href: '#approche', label: 'Méthode' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#equipe', label: 'Équipe' },
  { href: '#contact', label: 'Contact' },
];

export const PORTFOLIO_MSG = 'Bonjour SDS, je souhaite recevoir votre portfolio de projets.';
