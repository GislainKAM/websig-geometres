import React from 'react';
import { Icon } from '../ui/index.js';
import { BUSTE, BATIMENT } from '../../lib/markers.js';
import { chemin } from '../../lib/config.js';
import { dateCourte } from '../../lib/i18n.js';

/**
 * Page de transition : à l'arrivée, on choisit l'outil — vérifier un géomètre
 * ou vérifier un cabinet — puis on entre dans l'annuaire. Pas une page
 * d'accueil : une barre, un titre, deux choix, la fraîcheur des données. Les
 * liens partagés (#s=…, #outil=…) la sautent.
 *
 * Mouvement (maquette Claude Design du 11 décembre 2026) : entrée en cascade,
 * survol qui soulève la carte, et au choix la carte retenue se marque pendant
 * que l'autre s'efface, avant l'écran de chargement. Tout s'arrête sous
 * prefers-reduced-motion (globals.css).
 */
export function Choix({ A }) {
  const { T, lang, setLang, choisirOutil, geometres, cabinets, source, patch, go } = A;
  const [choisi, setChoisi] = React.useState(null);
  const minuterie = React.useRef(null);
  React.useEffect(() => () => clearTimeout(minuterie.current), []);

  const choisir = o => {
    if (choisi) return;
    setChoisi(o);
    const reduit = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    minuterie.current = setTimeout(() => choisirOutil(o), reduit ? 0 : 280);
  };

  const fraicheur = source && source.statut === 'verifie'
    ? T('Transcription relue le ', 'Transcription reviewed on ') + dateCourte(source.dateVerification) + T(' · source : Tableau OGEC 2026', ' · source: 2026 OGEC Register')
    : T('Transcription non vérifiée · source : Tableau OGEC 2026', 'Transcription not verified · source: 2026 OGEC Register');

  const outils = [
    {
      v: 'geometres', sym: 'privee', compte: geometres.length + T(' inscrits', ' registered'),
      titre: T('Vérifier un géomètre', 'Check a surveyor'),
      texte: T('Une personne se présente comme géomètre ? Vérifiez son inscription, sa catégorie et son numéro.', 'Someone says they are a surveyor? Check their registration, category and number.'),
      aide: T('Nom, ville ou n° · ex. A055', 'Name, town or no. · e.g. A055')
    },
    {
      v: 'cabinets', sym: 'cabinet', compte: cabinets.length + T(' cabinets agréés', ' approved firms'),
      titre: T('Vérifier un cabinet', 'Check a firm'),
      texte: T('Une société propose un bornage ou un levé ? Vérifiez qu\'elle est le cabinet d\'un géomètre agréé.', 'A company offers a boundary or land survey? Check that it is the firm of an approved surveyor.'),
      aide: T('Cabinet, ville ou n° d\'agrément', 'Firm, town or approval no.')
    }
  ];

  return (
    <div className="choix" data-screen-label="00 Choix de l'outil">
      <header className="choix__barre">
        <div className="tricolore" aria-hidden="true"><span /><span /><span /></div>
        <div className="choix__barre-in">
          <img src={chemin('/brand/logo-ogec.svg')} alt="Ordre National des Géomètres du Cameroun (OGEC)" className="choix__logo" />
          <span className="choix__sep" aria-hidden="true" />
          <span className="choix__nom">
            <span className="choix__nom-t">{T('Annuaire public', 'Public directory')}</span>
            <span className="choix__nom-s hide-mobile">{T('Géomètres et cabinets inscrits à l\'Ordre', 'Surveyors and firms registered with the Order')}</span>
          </span>
          <span className="choix__fill" />
          <button type="button" className="choix__aide" onClick={() => { patch({ screen: 'app' }); go('help', { faqQ: '' }); }}>
            <Icon name="help" /><span className="hide-mobile">{T('Aide', 'Help')}</span>
          </button>
          <div role="radiogroup" aria-label={T('Langue', 'Language')} className="choix__langues">
            <button type="button" role="radio" aria-checked={lang === 'FR'} onClick={() => setLang('FR')}>FR</button>
            <button type="button" role="radio" aria-checked={lang === 'EN'} onClick={() => setLang('EN')}>EN</button>
          </div>
        </div>
      </header>

      <main className={`choix__corps${choisi ? ' choix__corps--sortie' : ''}`}>
        <div className="choix__tete entre">
          <div className="choix__eyebrow"><span aria-hidden="true" />{T('Tableau de l\'Ordre 2026', '2026 Register of the Order')}</div>
          <h1 className="choix__titre">{T('Que voulez-vous vérifier ?', 'What do you want to check?')}</h1>
          <p className="choix__intro">{T('Avant de confier votre terrain, assurez-vous que la personne ou la société est bien inscrite à l\'Ordre National des Géomètres du Cameroun.', 'Before entrusting your land, make sure the person or company is registered with the National Order of Surveyors of Cameroon.')}</p>
        </div>

        <div className="choix__outils">
          {outils.map((o, i) => (
            <button
              key={o.v} type="button" onClick={() => choisir(o.v)} style={{ animationDelay: (90 + i * 90) + 'ms' }}
              className={`outil entre${choisi === o.v ? ' outil--choisi' : choisi ? ' outil--ecarte' : ''}`}
            >
              <span className="outil__haut">
                <span className={`outil__tuile outil__tuile--${o.v}`}><svg viewBox="-12 -12 24 24" width="40" height="40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: o.v === 'cabinets' ? BATIMENT('#fff') : BUSTE('#fff') }} /></span>
                <span className="outil__compte">{o.compte}</span>
              </span>
              <span className="outil__txt">
                <span className="outil__titre">{o.titre}</span>
                <span className="outil__texte">{o.texte}</span>
              </span>
              <span className="outil__pied">
                <span className="outil__aide">{o.aide}</span>
                <span className="outil__go">{T('Ouvrir', 'Open')}<Icon name="chevR" /></span>
              </span>
            </button>
          ))}
        </div>

        <div className="choix__pied entre" style={{ animationDelay: '300ms' }}>
          <span className="choix__fresh" data-statut={source && source.statut}><span aria-hidden="true" />{fraicheur}</span>
          <button type="button" className="choix__lien" onClick={() => patch({ screen: 'onb' })}>{T('Comment ça marche ?', 'How does it work?')}</button>
        </div>
      </main>
    </div>
  );
}
