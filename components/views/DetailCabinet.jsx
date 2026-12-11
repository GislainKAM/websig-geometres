import React from 'react';
import { Button, Badge, Icon } from '../ui/index.js';
import { Vignette, Avatar, BarreFiche } from '../Bits.jsx';
import { dateCourte } from '../../lib/i18n.js';

/**
 * Fiche d'un cabinet : même construction que la fiche d'un géomètre (statut,
 * numéro, contact, gestes utiles), plus le ou les géomètres agréés qui en
 * répondent, chacun relié à sa propre fiche. Le tableau ne donne que ce que
 * la fiche affiche : pas d'adresse exacte, pas de date de création.
 */
export function DetailCabinet({ A }) {
  const { selM: c, t, T, rn, source, openReport, toast, trouver, ouvrirCroise } = A;
  if (!c) return null;
  const [principal, ...autres] = c.telephones;

  const partager = async () => {
    const url = location.href.split('#')[0] + '#s=cabinet&id=' + c.id;
    try {
      if (navigator.share) { await navigator.share({ title: c.nom, url }); return; }
    } catch (e) { return; /* partage annulé */ }
    try { await navigator.clipboard.writeText(url); } catch (e) { /* presse-papiers refusé */ }
    toast(T('Lien de la fiche copié. Collez-le dans un SMS ou sur WhatsApp.', 'Profile link copied. Paste it in a text message or on WhatsApp.'));
  };

  const fraicheur = source && source.statut === 'verifie'
    ? T('transcription relue le ', 'transcription reviewed on ') + dateCourte(source.dateVerification)
    : T('transcription non vérifiée', 'transcription not verified');

  const Personne = ({ geoId, nom, identifiant, role }) => {
    const g = geoId ? trouver(geoId) : null;
    const contenu = (
      <>
        <span className="rang__av"><Avatar profil="privee" /></span>
        <span className="rang__txt">
          <span className="rang__sous">{role}</span>
          <span className="rang__nom">{nom}</span>
        </span>
        <span className="rang__num">{identifiant}{g ? <Icon name="chevR" /> : null}</span>
      </>
    );
    return g
      ? <button type="button" className="rang rang--bord" onClick={() => ouvrirCroise(g)}>{contenu}</button>
      : <div className="rang rang--bord">{contenu}</div>;
  };

  return (
    <article className="fiche" data-screen-label="04b Fiche cabinet">
      <div className="fiche__tete">
        <div className="fiche__tete-in">
          <Vignette cabinet={c} size={64} />
          <div className="fiche__qui">
            <h1 className="fiche__nom">{c.nom}</h1>
            <div className="fiche__type">{T('Cabinet', 'Firm')} · {c.ville || T('Ville non renseignée', 'Town not given')}</div>
          </div>
        </div>
      </div>

      <div className="fiche__corps">
        <div className="fiche__statut">
          <Icon name="check" />
          <span><strong>{T('Cabinet d\'un géomètre agréé', 'Firm of an approved surveyor')}</strong>{T(' · au tableau 2026', ' · 2026 register')}</span>
        </div>
        <dl className="dl">
          <div className="dl__c dl__c--2"><dt>{c.agrements.length > 1 ? T('N° d\'agrément des géomètres', 'Surveyors\' approval nos.') : T('N° d\'agrément du géomètre', 'Surveyor\'s approval no.')}</dt><dd className="dl__num">{c.agrements.join(' · ')}</dd></div>
          <div className="dl__c"><dt>{T('Ville', 'Town')}</dt><dd>{c.ville || '—'}{c.bp ? <><br />{c.bp}</> : null}</dd></div>
          <div className="dl__c"><dt>{t.region}</dt><dd>{c.region ? rn(c.region) : '—'}</dd></div>
          <div className="dl__c dl__c--2"><dt>{t.phone}</dt><dd>{c.telephones.length ? c.telephones.map(p => p.affiche).join(' · ') : T('Non communiqué', 'Not provided')}</dd></div>
          {c.emails.length ? <div className="dl__c dl__c--2"><dt>E-mail</dt><dd className="dl__mail">{c.emails.map((e, i) => <React.Fragment key={e}>{i ? <br /> : null}<a href={'mailto:' + e}>{e}</a></React.Fragment>)}</dd></div> : null}
        </dl>

        {principal ? (
          <div className="fiche__appels">
            <a className="btn btn--primary btn--lg btn--full fiche__appel1" href={'tel:' + principal.compose}>
              <Icon name="phone" />{T('Appeler le ', 'Call ')}{principal.affiche}
            </a>
            {autres.map(p => (
              <a key={p.compose} className="btn btn--secondary btn--md btn--full" href={'tel:' + p.compose}>
                <Icon name="phone" />{T('Appeler le ', 'Call ')}{p.affiche}
              </a>
            ))}
          </div>
        ) : null}

        <section className="fiche__resp" aria-label={T('Géomètres responsables', 'Responsible surveyors')}>
          <h2 className="fiche__h">{c.responsables.length > 1 ? T('Géomètres agréés du cabinet', 'Approved surveyors of the firm') : T('Géomètre agréé du cabinet', 'Approved surveyor of the firm')}</h2>
          {c.responsables.map(r => (
            <React.Fragment key={r.geoId}>
              <Personne geoId={r.geoId} nom={r.nom} identifiant={r.identifiant} role={r.interim ? T('Titulaire', 'Holder') : T('Géomètre-Expert agréé', 'Approved Chartered Surveyor')} />
              {r.interim ? (
                <>
                  <Personne geoId={r.interim.geoId} nom={r.interim.nom} identifiant={r.interim.identifiant} role={T('Géré par intérim par', 'Managed ad interim by')} />
                  <p className="fiche__note">{T('Le tableau de l\'Ordre indique que ce cabinet est géré par intérim (« ai »). Pour savoir depuis quand et jusqu\'à quand, renseignez-vous auprès de l\'Ordre.', 'The Order\'s register states that this firm is managed ad interim (“ai”). Ask the Order since when and for how long.')}</p>
                </>
              ) : null}
            </React.Fragment>
          ))}
        </section>

        <div className="fiche__duo">
          <Button variant="secondary" full onClick={partager}><Icon name="share" />{t.share}</Button>
          <Button variant="secondary" full onClick={() => openReport(c.id, 'fiche')}><Icon name="flag" />{t.report}</Button>
        </div>
        <div className="fiche__conseil"><span className="c-bleu"><Icon name="info" /></span>{t.quote}</div>
        <p className="fiche__source">{T('Le point sur la carte est la ville déclarée, pas l\'adresse du cabinet.', 'The point on the map is the declared town, not the firm\'s address.')}</p>
        <p className="fiche__source">{T('Source : tableau de l\'Ordre 2026, liste des Géomètres-Experts agréés en clientèle privée · ', 'Source: 2026 Register of the Order, list of Chartered Surveyors approved for private practice · ')}{fraicheur}</p>
      </div>
      <BarreFiche A={A} tel={principal} onPartager={partager} onSignaler={() => openReport(c.id, 'fiche')} />
    </article>
  );
}
