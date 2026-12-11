import React from 'react';
import { Icon } from '../ui/index.js';
import { Aerial } from '../Bits.jsx';

// Villes proposées en raccourci, par ordre d'usage courant (capitales de
// région d'abord), réduites à celles qui ont au moins un membre.
const RACCOURCIS = ['Yaoundé', 'Douala', 'Bafoussam', 'Kribi', 'Bertoua', 'Bamenda', 'Garoua', 'Maroua'];

export function Home({ A }) {
  const { t, T, pl, donnees, cab, villes, cityCount, regCount, runSearch, go, openReport, showAll, nearMe } = A;
  // Comptes de l'outil courant (géomètres ou cabinets), hors étranger.
  const nCities = villes.filter(v => cityCount[v.ville] && v.region !== 'Hors Cameroun').length;
  const nRegions = Object.keys(regCount).filter(r => r !== 'Hors Cameroun').length;
  const unite = cab ? [['cabinet', 'cabinets'], ['firm', 'firms']] : [['géomètre', 'géomètres'], ['surveyor', 'surveyors']];
  const cartes = RACCOURCIS.filter(v => cityCount[v]).slice(0, 6)
    .map(v => ({ ville: v, count: cityCount[v], info: villes.find(x => x.ville === v) }));
  const nbMembres = donnees.length;

  return (
    <div className="home" data-screen-label="02 Carte">
      <div>
        <div className="eyebrow">{cab ? pl(nbMembres, ['cabinet agréé', 'cabinets agréés'], ['approved firm', 'approved firms']) : pl(nbMembres, ['géomètre inscrit', 'géomètres inscrits'], ['registered surveyor', 'registered surveyors'])} · {nCities}{T(' villes', ' towns')}</div>
        <h1 className="home__titre">{t.whereLook}</h1>
      </div>

      <div className="home__villes">
        {cartes.map(c => (
          <button key={c.ville} type="button" className="ville-carte" onClick={() => runSearch(c.ville)}
            aria-label={`${c.ville} : ${pl(c.count, unite[0], unite[1])}`}>
            <Aerial lat={c.info.lat} lon={c.info.lon} z={15} demiLargeur={110} demiHauteur={60} />
            <span className="ville-carte__voile" aria-hidden="true" />
            <span className="ville-carte__pied">
              <span className="ville-carte__nom">{c.ville}</span>
              <span className="ville-carte__n">{c.count}</span>
            </span>
          </button>
        ))}
      </div>

      <button type="button" className="ligne-action home__tire home__moi" onClick={nearMe}>
        <span className="ligne-action__ic"><Icon name="locate" /></span>
        <span className="ligne-action__t">{t.nearMeLbl}</span>
        <Icon name="chevR" />
      </button>
      <button type="button" className="ligne-action home__tire" onClick={() => go('places', { pq: '' })}>
        <span className="ligne-action__ic"><Icon name="pin" /></span>
        <span className="ligne-action__t">{T('Toutes les régions et villes', 'All regions and towns')} · {nRegions} / {nCities}</span>
        <Icon name="chevR" />
      </button>
      <button type="button" className="ligne-action home__tire" onClick={showAll}>
        <span className="ligne-action__ic"><Icon name="list" /></span>
        <span className="ligne-action__t">{cab ? T('Voir tous les cabinets', 'See all firms') : T('Voir tous les géomètres', 'See all surveyors')} · {donnees.length}</span>
        <Icon name="chevR" />
      </button>

      <div className="home__numero">
        <div>
          <div className="home__numero-t">{cab ? T('Vérifier un n° d\'agrément', 'Check an approval no.') : t.checkNum}</div>
          <div className="home__numero-d">{cab ? T('Tapez-le dans la recherche : il mène au cabinet du géomètre agréé.', 'Type it in the search bar: it leads to the approved surveyor\'s firm.') : t.checkNumT}</div>
        </div>
        <span className="home__numero-ex">{cab ? 'A050' : 'A055'}</span>
      </div>

      <nav aria-label={t.otherActions} className="home__autres">
        <button type="button" onClick={() => go('legend')}><span className="c-bleu"><Icon name="info" /></span>{t.readMap}</button>
        <button type="button" onClick={() => openReport(null, null)}><span className="c-alerte"><Icon name="flag" /></span>{t.reportProblem}</button>
        <button type="button" onClick={() => openReport(null, 'maj')}><span className="c-bleu"><Icon name="user" /></span>{t.surveyorArea}</button>
      </nav>
    </div>
  );
}
