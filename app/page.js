import { getGeometres, getVilles, getNonLocalisesCount, SOURCE } from '../lib/geometres.js';
import { getCabinets } from '../lib/cabinets.js';
import { AnnuaireApp } from '../components/AnnuaireApp.jsx';

// Toutes les colonnes du Tableau OGEC sont publiables (décision du 17 août
// 2026, document officiel déjà public — voir BRIEF.md exigence #2). La
// réserve qui reste, et que l'UI doit garder visible, porte sur
// l'exactitude de la transcription : voir data/ocr-draft/README.md.
export default function Home() {
  const geometres = getGeometres();
  const villes = getVilles();
  const nonLocalises = getNonLocalisesCount();
  const cabinets = getCabinets();

  return (
    <AnnuaireApp
      geometres={geometres}
      cabinets={cabinets}
      villes={villes}
      source={SOURCE}
      nonLocalises={nonLocalises}
    />
  );
}
