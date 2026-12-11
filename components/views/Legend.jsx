import React from 'react';
import { Button, Icon } from '../ui/index.js';
import { Sym } from '../Bits.jsx';

/** Comment lire la carte : cinq lignes, chacune un symbole et une phrase. */
export function Legend({ A }) {
  const { t, T, back, cab } = A;
  const lignes = [
    cab ? { sym: <Sym profil="cabinet" size={16} />, titre: T('Un symbole = un cabinet', 'One symbol = one firm'),
      texte: T('Carré bleu foncé avec un bâtiment : cabinet d\'un Géomètre-Expert agréé en clientèle privée. Il est placé dans la ville déclarée au tableau, pas à son adresse.', 'Dark blue square with a building: firm of a Chartered Surveyor approved for private practice. It is placed in the town declared in the register, not at its address.') }
      : { sym: (
      <div className="lg__col">{['privee', 'experts', 'topo'].map(k => <Sym key={k} profil={k} size={16} />)}</div>
    ), titre: t.lg1, texte: t.lg1t },
    { sym: <span className="lg__nombre">12</span>, titre: t.lg2, texte: t.lg2t },
    { sym: <span className="lg__moi" />, titre: t.lg3, texte: t.lg3t },
    { sym: <span className="lg__env">≈</span>, titre: t.lg4, texte: t.lg4t },
    { sym: <Icon name="hand" />, titre: t.lg5, texte: t.lg5t }
  ];
  return (
    <div className="lg" data-screen-label="06 Comment lire la carte">
      <ol className="lg__liste">
        {lignes.map((l, i) => (
          <li key={i}>
            <div className="lg__sym">{l.sym}</div>
            <div><div className="lg__t">{l.titre}</div><p className="lg__d">{l.texte}</p></div>
          </li>
        ))}
      </ol>
      <Button size="lg" full onClick={back}>{t.backMap}</Button>
    </div>
  );
}
