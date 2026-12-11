import React from 'react';
import { Badge } from '../ui/index.js';
import { chemin } from '../../lib/config.js';
import { dateCourte } from '../../lib/i18n.js';

/** Sources, fraîcheur et limites des données. Le statut de relecture est celui de la source, pas un texte figé. */
export function About({ A }) {
  const { t, T, source, geometres, cabinets, nonLocalises, openReport } = A;
  const verifie = source && source.statut === 'verifie';
  const fraicheur = T('Transcription du ', 'Transcribed on ') + dateCourte(source.dateTranscription)
    + (verifie ? T(' · relue le ', ' · reviewed on ') + dateCourte(source.dateVerification) : T(' · non vérifiée', ' · not verified'));

  return (
    <div className="apropos" data-screen-label="10 À propos">
      <div>
        <h1 className="home__titre">{t.aboutTitle}</h1>
        <p className="muted muted--l">{t.aboutT}</p>
      </div>
      <dl className="dl dl--liste">
        <div className="dl__c"><dt>{t.srcLbl}</dt><dd>{T('Tableau officiel de l\'Ordre 2026, ', 'Official 2026 Register of the Order, ')}{geometres.length}{T(' inscrits.', ' registered.')}</dd></div>
        <div className="dl__c"><dt>{T('Cabinets', 'Firms')}</dt><dd>{T(`${cabinets.length} cabinets, tirés de la liste des Géomètres-Experts agréés en clientèle privée : c'est la seule liste du tableau qui nomme un cabinet. Les autres géomètres déclarent un lieu de service (administration, entreprise), qui n'est pas un cabinet agréé. Le tableau ne donne pas l'adresse des cabinets : le point sur la carte est la ville déclarée.`, `${cabinets.length} firms, taken from the list of Chartered Surveyors approved for private practice: it is the only list in the register that names a firm. Other surveyors declare a place of work (administration, company), which is not an approved firm. The register does not give firms' addresses: the point on the map is the declared town.`)}</dd></div>
        <div className="dl__c"><dt>{t.updated}</dt><dd>{fraicheur} <Badge tone={verifie ? 'agree' : 'alerte'}>{verifie ? T('Relue', 'Reviewed') : T('Non vérifiée', 'Unverified')}</Badge></dd></div>
        {source.ajouts.n ? (
          <div className="dl__c"><dt>{T('Inscriptions récentes', 'Recent registrations')}</dt><dd>{T(`${source.ajouts.n} géomètres ajoutés d'après la ${source.ajouts.decisions.join(' ; ').replace(/^Décision/, 'décision')}. Seuls leur nom et leur matricule figurent dans la décision : ville, téléphone et e-mail ne sont pas connus. Ces fiches n'ont pas été relues.`, `${source.ajouts.n} surveyors added from ${source.ajouts.decisions.join('; ')}. The decision gives only their name and registration number: town, phone and email are not known. These profiles have not been reviewed.`)}</dd></div>
        ) : null}
        <div className="dl__c"><dt>{t.statusLbl}</dt><dd>{t.statusT}</dd></div>
        <div className="dl__c"><dt>Positions</dt><dd>{t.posT}{nonLocalises ? ' ' + T(`${nonLocalises} fiche${nonLocalises > 1 ? 's' : ''} sans ville reconnue ${nonLocalises > 1 ? 'ne sont pas placées' : "n'est pas placée"} sur la carte, mais ${nonLocalises > 1 ? 'figurent' : 'figure'} dans la liste.`, `${nonLocalises} profile${nonLocalises > 1 ? 's' : ''} with no recognised town ${nonLocalises > 1 ? 'are' : 'is'} not placed on the map but appear${nonLocalises > 1 ? '' : 's'} in the list.`) : ''}</dd></div>
        <div className="dl__c"><dt>{t.basemap}</dt><dd>{t.basemapT}<br />{T('Vues aériennes : © Esri, Maxar, Earthstar Geographics', 'Aerial views: © Esri, Maxar, Earthstar Geographics')}<br />{T('Limites du Cameroun : geoBoundaries (CC-BY 3.0)', 'Cameroon boundaries: geoBoundaries (CC-BY 3.0)')}</dd></div>
        <div className="dl__c"><dt>{t.yourData}</dt><dd>{t.yourDataT}</dd></div>
      </dl>
      <p className="muted muted--s">
        {t.err1}
        <button type="button" className="link" onClick={() => openReport(null, 'fiche')}>{t.err2}</button>
        {t.err3}
      </p>
      <div className="apropos__pied">
        <img src={chemin('/brand/logo-ogec-mark.svg')} alt="OGEC" style={{ height: 28, width: 'auto' }} />
      </div>
    </div>
  );
}
