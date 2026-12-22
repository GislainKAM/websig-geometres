// Annuaire des cabinets : dérivé du Tableau OGEC 2026, sans donnée ajoutée.
//
// Seule la liste 1 (« géomètres autorisés », Géomètres-Experts agréés en
// clientèle privée) porte une vraie colonne « cabinet ». Les listes 3 et 4
// n'ont qu'un « lieu de service » (l'employeur : MINDCAF, MAETUR… et quelques
// sociétés), qui n'est pas un cabinet agréé — même règle que la plateforme
// OGEC (décision du 23 août 2026). Le B122 de la liste 3 a un champ
// « cabinet » qui vaut « SRC/EN », un service : écarté pour la même raison.
//
// Un cabinet = un nom de cabinet de la liste 1. Il peut avoir plusieurs
// géomètres agréés (SCP GLONAS Ltd : A073 et A074). Trois lignes portent un
// intérim, écrit dans la colonne du nom : « Cab.NJOMGANG Henri (Nchottou M
// Ahmed ai) » = cabinet de NJOMGANG Henri, géré par intérim (« ai ») par
// NCHOTTOU M. Ahmed. On sépare les deux, et on relie l'intérimaire à sa
// propre fiche quand il est inscrit.
//
// Le point sur la carte reste le chef-lieu déclaré, pas l'adresse du cabinet
// (même réserve que les géomètres, voir CLAUDE.md).
import { getGeometres, parseTelephones, parMatricule } from './geometres.js';

// Logos réels fournis par l'utilisateur le 24 août 2026 (copiés de la
// plateforme OGEC), LIDAR ONE le 22 décembre 2026. Aucun logo deviné pour les autres : initiales.
const LOGO_PAR_AGREMENT = {
  A050: '/logos/nis.jpg',
  A051: '/logos/ngomez-engineering.png',
  A078: '/logos/lidar-one.jpg'
};

/** Clé de comparaison de noms : sans accents, ponctuation ni casse. */
export function cleNom(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

/** « Cab.X (Y ai) » → { titulaire: X, interim: Y } ; sinon { titulaire: nom }. */
export function lireIntérim(nom) {
  const m = String(nom).match(/^\s*Cab\.?\s*(.+?)\s*\((.+?)\s+a\.?\s?i\.?\s*\)\s*$/i);
  return m ? { titulaire: m[1].trim(), interim: m[2].trim() } : { titulaire: String(nom).trim(), interim: null };
}

/** Initiales d'un nom de cabinet, pour la vignette sans logo. */
export function initiales(nom) {
  const mots = String(nom).replace(/^(cabinet|cab\.?|ets|scp)\s+/i, '')
    .replace(/\b(sarl|ltd|co|corporation|consulting)\b/gi, '').split(/[\s\-.]+/).filter(Boolean);
  return (mots.length > 1 ? mots[0][0] + mots[1][0] : (mots[0] || '?').slice(0, 2)).toUpperCase();
}

const slug = s => cleNom(s).replace(/ /g, '-');

function buildCabinets() {
  const geometres = getGeometres();
  const parCle = new Map();
  for (const g of geometres) {
    if (g.profil !== 'privee' || !g.cabinet) continue;
    const cle = cleNom(g.cabinet);
    if (!parCle.has(cle)) parCle.set(cle, []);
    parCle.get(cle).push(g);
  }
  const out = [];
  for (const membres of parCle.values()) {
    membres.sort((a, b) => a.identifiant.localeCompare(b.identifiant, 'fr'));
    const ref = membres[0];
    const responsables = membres.map(g => {
      const { titulaire, interim } = lireIntérim(g.nom);
      const cleI = interim ? cleNom(interim) : null;
      const fiche = cleI ? geometres.find(x => cleNom(x.nom) === cleI && x.id !== g.id) : null;
      return {
        geoId: g.id, identifiant: g.identifiant, nom: titulaire,
        interim: interim ? { nom: fiche ? fiche.nom : interim, geoId: fiche ? fiche.id : null, identifiant: fiche ? fiche.identifiant : '' } : null
      };
    });
    const telephones = [];
    membres.forEach(g => g.telephones.forEach(p => { if (!telephones.find(x => x.compose === p.compose)) telephones.push(p); }));
    const emails = [...new Set(membres.map(g => g.email).filter(Boolean))];
    const bp = (ref.adresse.match(/B\.?\s?P\.?\s*:?\s*\d+/i) || [''])[0].replace(/B\.?\s?P\.?\s*:?\s*/i, 'B.P. ');
    const agrements = membres.map(g => g.identifiant);
    const logo = agrements.map(a => LOGO_PAR_AGREMENT[a]).find(Boolean) || null;
    out.push({
      id: 'cab-' + slug(ref.cabinet),
      type: 'cabinet',
      profil: 'cabinet',
      nom: ref.cabinet.trim(),
      identifiant: agrements[0],
      agrements,
      responsables,
      // Texte cherché par lib/recherche.js (champ « cabinet » des géomètres) :
      // noms des responsables et des intérimaires, tous les n° d'agrément.
      cabinet: responsables.map(r => r.nom + (r.interim ? ' ' + r.interim.nom : '')).concat(agrements).join(' '),
      interim: responsables.some(r => r.interim),
      adresse: ref.adresse,
      bp,
      telephones,
      email: emails[0] || '',
      emails,
      logo,
      ville: ref.ville, pays: ref.pays, region: ref.region, villeResolue: ref.villeResolue,
      centre: ref.centre, lat: ref.lat, lon: ref.lon
    });
  }
  // Par n° d'agrément du premier géomètre (A011 < A033), comme les géomètres.
  return out.sort(parMatricule);
}

let cache = null;
export function getCabinets() {
  if (!cache) cache = buildCabinets();
  return cache;
}

/** Cabinet dont le géomètre (id de fiche) est le titulaire. */
export function cabinetDe(geoId) {
  return getCabinets().find(c => c.responsables.some(r => r.geoId === geoId)) || null;
}

/** Cabinets que le géomètre gère par intérim. */
export function cabinetsEnInterim(geoId) {
  return getCabinets().filter(c => c.responsables.some(r => r.interim && r.interim.geoId === geoId));
}

export { parseTelephones };
