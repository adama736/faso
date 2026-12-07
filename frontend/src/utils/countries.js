// Correspondance nom de pays → code ISO 3166-1 alpha-2, pour afficher le drapeau officiel.
//
// Fonctionne pour tous les pays du monde :
//  1. les noms officiels en français, anglais, portugais et espagnol sont générés
//     automatiquement par le navigateur (Intl.DisplayNames) pour chacun des codes ci-dessous ;
//  2. ALIASES couvre les variantes courantes, et garantit les pays du site
//     même sur un navigateur ancien.
// Accents, majuscules, apostrophes et tirets sont ignorés : « Côte d’Ivoire »,
// « cote d'ivoire » et « COTE-D-IVOIRE » donnent tous « ci ».

const ISO_CODES = (
  'ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bv bw by bz ' +
  'ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ' +
  'ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm hn hr ht hu id ie il im in io iq ir is it je jm jo jp ' +
  'ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt ' +
  'mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw ' +
  'sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug ' +
  'um us uy uz va vc ve vg vi vn vu wf ws xk ye yt za zm zw'
).split(' ');

// Variantes de noms (déjà normalisées ou non : elles passent par normalize()).
const ALIASES = {
  bf: ['Burkina Faso', 'Burkina', 'Haute-Volta'],
  ml: ['Mali'],
  ne: ['Niger'],
  ci: ['Côte d’Ivoire', 'Cote d Ivoire', 'Ivory Coast'],
  cv: ['Cap-Vert', 'Cabo Verde', 'Cape Verde', 'Îles du Cap-Vert'],
  gw: ['Guinée-Bissau', 'Guinea-Bissau', 'Guiné-Bissau', 'Guinee Bissau'],
  gn: ['Guinée', 'Guinée-Conakry', 'Guinea'],
  gq: ['Guinée équatoriale', 'Equatorial Guinea'],
  km: ['Comores', 'Union des Comores', 'Comoros'],
  mz: ['Mozambique', 'Moçambique'],
  fr: ['France', 'République française'],
  lr: ['Libéria', 'Liberia'],
  st: ['Sao Tomé-et-Principe', 'São Tomé-et-Príncipe', 'São Tomé e Príncipe', 'Sao Tome and Principe', 'São Tomé'],
  sn: ['Sénégal', 'Senegal'],
  tg: ['Togo'],
  bj: ['Bénin', 'Benin'],
  gh: ['Ghana'],
  ng: ['Nigeria', 'Nigéria'],
  td: ['Tchad', 'Chad'],
  cm: ['Cameroun', 'Cameroon'],
  ma: ['Maroc', 'Morocco'],
  mr: ['Mauritanie', 'Mauritania'],
  cd: ['RDC', 'RD Congo', 'République démocratique du Congo', 'Congo-Kinshasa', 'DR Congo'],
  cg: ['Congo', 'Congo-Brazzaville', 'République du Congo'],
  cf: ['Centrafrique', 'République centrafricaine'],
  gb: ['Royaume-Uni', 'Grande-Bretagne', 'Angleterre', 'United Kingdom', 'UK'],
  us: ['États-Unis', 'Etats-Unis', 'USA', 'United States'],
  ae: ['Émirats arabes unis', 'EAU', 'UAE'],
  cn: ['Chine', 'China'],
};

/** Minuscules, sans accents ni ponctuation : « Côte d’Ivoire » → « cote d ivoire ». */
export function normalize(name) {
  return String(name)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`´\-–—.,()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

let index;
function buildIndex() {
  const map = new Map();
  if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
    for (const lang of ['fr', 'en', 'pt', 'es']) {
      let names;
      try { names = new Intl.DisplayNames([lang], { type: 'region' }); } catch { continue; }
      for (const code of ISO_CODES) {
        try {
          const label = names.of(code.toUpperCase());
          if (label && label.toLowerCase() !== code) map.set(normalize(label), code);
        } catch { /* code inconnu du navigateur */ }
      }
    }
  }
  // Les variantes l'emportent sur les noms générés (ex. « Congo » → République du Congo).
  for (const [code, names] of Object.entries(ALIASES)) {
    for (const n of names) map.set(normalize(n), code);
  }
  return map;
}

/** Code ISO 3166-1 alpha-2 (en minuscules) d'un pays, ou null s'il est inconnu. */
export function countryCode(name) {
  if (!name) return null;
  const key = normalize(name);
  if (/^[a-z]{2}$/.test(key) && ISO_CODES.includes(key)) return key; // déjà un code ISO
  index ??= buildIndex();
  return index.get(key) ?? null;
}
