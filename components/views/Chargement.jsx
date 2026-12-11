import React from 'react';

/**
 * Chargement entre la page de transition et l'annuaire : une parcelle se
 * trace, une borne se pose à chaque angle, un réticule de visée suit.
 *
 * Il ne dure jamais plus que le vrai chargement (la carte qui s'initialise,
 * `A.s.carteOk`) : pas d'attente ajoutée. S'il se termine en moins de
 * 150 ms, il n'apparaît pas du tout (.chargement : apparition différée).
 * Les deux premières étapes sont déjà acquises (données embarquées au
 * build) ; la troisième se coche quand la carte est prête.
 */
export function Chargement({ A }) {
  const { T, s, cab, donnees, cityCount } = A;
  const nVilles = Object.keys(cityCount).length;
  const etapes = [
    { k: 1, fait: true, t: cab ? T('Liste des cabinets agréés · ', 'Approved firms · ') + donnees.length : T('Tableau de l\'Ordre · ', 'Register of the Order · ') + donnees.length + T(' inscrits', ' registered') },
    { k: 2, fait: true, t: T('Villes déclarées · ', 'Declared towns · ') + nVilles },
    { k: 3, fait: !!s.carteOk, t: T('Carte de repérage', 'Locator map') }
  ];
  return (
    <div className={`chargement${s.charge === 'sortie' ? ' chargement--sortie' : ''}`} role="status" aria-live="polite">
      <div className="chargement__in">
        <svg className="parcelle" viewBox="0 0 290 240" aria-hidden="true">
          <path d="M0 120H290M145 0V240" className="parcelle__axes" />
          <path d="M40 150L110 40L230 60L250 170L120 200Z" className="parcelle__fond" />
          <path d="M40 150L110 40L230 60L250 170L120 200Z" className="parcelle__trace" />
          {[[40, 150], [110, 40], [230, 60], [250, 170], [120, 200]].map(([x, y], i) => (
            <rect key={i} className="parcelle__borne" style={{ animationDelay: (i * 0.34) + 's' }} x={x - 6} y={y - 6} width="12" height="12" />
          ))}
          <g className="parcelle__reticule"><circle r="14" /><path d="M0 -22V-6M0 6V22M-22 0H-6M6 0H22" /></g>
        </svg>
        <div className="chargement__txt">
          <div className="eyebrow">{T('Tableau de l\'Ordre 2026', '2026 Register of the Order')}</div>
          <div className="chargement__titre">{cab ? T('Ouverture de l\'annuaire des cabinets', 'Opening the firm directory') : T('Ouverture de l\'annuaire des géomètres', 'Opening the surveyor directory')}</div>
        </div>
        <div className="chargement__barre"><span /></div>
        <ul className="chargement__etapes">
          {etapes.map(e => (
            <li key={e.k} className={e.fait ? 'fait' : ''} style={{ animationDelay: (0.15 + e.k * 0.25) + 's' }}>
              <span className="chargement__case">{e.fait ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> : null}</span>
              <span>{e.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
