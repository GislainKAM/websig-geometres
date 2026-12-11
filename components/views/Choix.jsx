import React from 'react';
import { Icon } from '../ui/index.js';
import { Sym } from '../Bits.jsx';
import { chemin } from '../../lib/config.js';
import { dateCourte } from '../../lib/i18n.js';

/**
 * Page de transition : à l'arrivée, on choisit l'outil — vérifier un géomètre
 * ou vérifier un cabinet — puis on entre dans l'annuaire. Pas une page
 * d'accueil : un titre, deux choix, la fraîcheur des données. Les liens
 * partagés (#s=…, #outil=…) la sautent.
 */
export function Choix({ A }) {
  const { T, lang, setLang, choisirOutil, geometres, cabinets, source, patch } = A;
  const fraicheur = source && source.statut === 'verifie'
    ? T('Tableau de l\'Ordre 2026 · transcription relue le ', '2026 Register of the Order · transcription reviewed on ') + dateCourte(source.dateVerification)
    : T('Tableau de l\'Ordre 2026 · transcription non vérifiée', '2026 Register of the Order · transcription not verified');

  const outils = [
    {
      v: 'geometres', sym: 'privee',
      titre: T('Vérifier un géomètre', 'Check a surveyor'),
      texte: T('Une personne se présente comme géomètre ? Vérifiez qu\'elle est inscrite au tableau de l\'Ordre.', 'Someone says they are a surveyor? Check that they are on the Order\'s register.'),
      meta: geometres.length + T(' inscrits · nom, ville ou n° (A055)', ' registered · name, town or no. (A055)')
    },
    {
      v: 'cabinets', sym: 'cabinet',
      titre: T('Vérifier un cabinet', 'Check a firm'),
      texte: T('Une société propose un bornage ou un levé ? Vérifiez qu\'elle est le cabinet d\'un géomètre agréé.', 'A company offers a boundary or land survey? Check that it is the firm of an approved surveyor.'),
      meta: cabinets.length + T(' cabinets · nom, ville ou n° d\'agrément', ' firms · name, town or approval no.')
    }
  ];

  return (
    <main className="choix" data-screen-label="00 Choix de l'outil">
      <div className="choix__haut">
        <img src={chemin('/brand/logo-ogec-sombre.svg')} alt="Ordre National des Géomètres du Cameroun (OGEC)" className="choix__logo" />
        <button type="button" className="head__lang" onClick={() => setLang(lang === 'EN' ? 'FR' : 'EN')} lang={lang === 'EN' ? 'fr' : 'en'}
          aria-label={lang === 'EN' ? 'Passer en français' : 'Switch to English'}>{lang === 'EN' ? 'FR' : 'EN'}</button>
      </div>

      <div className="choix__corps">
        <div className="choix__eyebrow">{T('Annuaire public de l\'Ordre des Géomètres', 'Public directory of the Order of Surveyors')}</div>
        <h1 className="choix__titre">{T('Que voulez-vous vérifier ?', 'What do you want to check?')}</h1>

        <div className="choix__outils">
          {outils.map(o => (
            <button key={o.v} type="button" className="outil" onClick={() => choisirOutil(o.v)}>
              <span className="outil__sym"><Sym profil={o.sym} size={28} /></span>
              <span className="outil__txt">
                <span className="outil__titre">{o.titre}</span>
                <span className="outil__texte">{o.texte}</span>
                <span className="outil__meta">{o.meta}</span>
              </span>
              <span className="outil__go"><Icon name="chevR" size={24} /></span>
            </button>
          ))}
        </div>

        <p className="choix__fresh" data-statut={source && source.statut}>{fraicheur}</p>
        <button type="button" className="choix__lien" onClick={() => patch({ screen: 'onb' })}>{T('Comment ça marche ?', 'How does it work?')}</button>
      </div>
    </main>
  );
}
