import { useEffect } from 'react';
import { OFFICES } from '../config/site';
import Footer, { LEGAL_LINKS } from './layout/Footer';
import Logo from './common/Logo';
import '../styles/legal.css';

const PHONES = OFFICES.map((o) => `${o.city} : ${o.phones.join(', ')}`).join(' ; ');

// Contenu des pages légales. Ne contient que des informations vérifiables :
// à compléter par SDS (immatriculation, directeur de la publication…) lorsqu'elles seront communiquées.
const PAGES = {
  'mentions-legales': {
    title: 'Mentions légales',
    sections: [
      ['Éditeur du site', [
        'Sahel Digital Système (SDS), entreprise d’ingénierie informatique et de technologies financières.',
        'Bureaux : Ouagadougou (Burkina Faso) et Bamako (Mali).',
        `Téléphone : ${PHONES}.`,
        'Les informations d’immatriculation de la société sont disponibles sur demande.',
      ]],
      ['Hébergement', [
        'Le site est hébergé par Render (Render Services, Inc.), plateforme d’hébergement en nuage.',
      ]],
      ['Contenus', [
        'Les textes, le logo et les visuels de ce site sont la propriété de Sahel Digital Système, sauf mention contraire. Les drapeaux proviennent de la bibliothèque libre flag-icons. Les visuels des projets sont des illustrations : ils ne montrent pas de système en production.',
      ]],
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    sections: [
      ['Données collectées', [
        'Le formulaire de contact recueille les informations que vous saisissez : nom, organisation, e-mail ou téléphone, objet, date souhaitée et description de votre projet. Ces informations sont enregistrées par SDS uniquement pour traiter votre demande et vous recontacter.',
        'Le bouton WhatsApp prépare un message dans l’application WhatsApp : rien n’est envoyé tant que vous ne l’envoyez pas vous-même. Vos échanges sur WhatsApp relèvent ensuite des conditions de ce service.',
      ]],
      ['Vos droits', [
        'Pour consulter, corriger ou faire supprimer les informations que vous avez transmises, contactez SDS par téléphone ou sur WhatsApp.',
      ]],
      ['Cookies et mesure d’audience', [
        'Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ni de publicité. Aucune bannière de consentement n’est donc nécessaire.',
        'Seules vos préférences d’affichage sont mémorisées sur votre appareil (stockage local du navigateur) : le thème clair ou sombre, la taille du texte et le dernier état connu du site (ouvert ou en maintenance). Elles ne sont transmises à personne et vous pouvez les effacer depuis les réglages de votre navigateur.',
      ]],
      ['Services tiers', [
        'Les polices de caractères sont chargées depuis Google Fonts : votre navigateur contacte alors les serveurs de Google, qui reçoivent votre adresse IP.',
        'Le site et le serveur qui reçoit les demandes de contact sont hébergés par Render.',
        'Certaines vidéos publiées par SDS sont hébergées par YouTube (mode confidentialité renforcée) ou Vimeo. Le lecteur ne se charge que lorsque vous cliquez sur « Lire la vidéo » : à ce moment seulement, votre navigateur contacte ce service, qui reçoit votre adresse IP et peut appliquer ses propres règles (dont des cookies ou un stockage local).',
      ]],
    ],
  },
  accessibilite: {
    title: 'Déclaration d’accessibilité',
    sections: [
      ['Fonctionnalités proposées', [
        'Mode sombre et mode clair, réglage de la taille du texte (A− et A+), navigation complète au clavier, lien d’accès direct au contenu.',
        'Les animations sont réduites ou supprimées lorsque votre appareil le demande (réglage « réduire les animations »).',
        'Les formulaires indiquent clairement les champs obligatoires et les erreurs de saisie.',
      ]],
      ['Signaler une difficulté', [
        `Si vous ne parvenez pas à accéder à un contenu ou à un service, écrivez-nous sur WhatsApp ou appelez-nous (${PHONES}) : nous vous transmettrons l’information sous une autre forme.`,
      ]],
    ],
  },
};

export default function LegalPage({ slug }) {
  const page = PAGES[slug] || PAGES['mentions-legales'];

  useEffect(() => {
    scrollTo(0, 0);
    const prev = document.title;
    document.title = `${page.title} · Sahel Digital Système`;
    return () => { document.title = prev; };
  }, [page]);

  return (
    <>
      <a className="skip" href="#lg-main" onClick={(e) => { e.preventDefault(); document.getElementById('lg-main')?.focus(); }}>
        Aller au contenu
      </a>
      <header className="lg-top">
        <div className="wrap lg-top-in">
          <a className="lg-brand" href="#top"><Logo size={40} /><span>Sahel Digital Système</span></a>
          <a className="lg-back" href="#top">← Retour au site</a>
        </div>
      </header>
      <main id="lg-main" className="lg" tabIndex={-1}>
        <div className="wrap lg-in">
          <nav className="lg-nav" aria-label="Informations légales">
            {LEGAL_LINKS.map((l) => (
              <a key={l.href} href={l.href} aria-current={l.href === `#/${slug}` ? 'page' : undefined}>{l.label}</a>
            ))}
          </nav>
          <article>
            <h1>{page.title}</h1>
            {page.sections.map(([h, paras]) => (
              <div className="lg-sec" key={h}>
                <h2>{h}</h2>
                {paras.map((p) => <p key={p}>{p}</p>)}
              </div>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
