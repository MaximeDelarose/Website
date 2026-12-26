/**
 * Flipper ♡ — récompenses de fin de partie, dans l'économie existante (pièces, un peu d'énergie, quelques diamants, succès, cosmétique
 * exclusif). Aucune nouvelle monnaie. Pure et testée. Plafonds quotidiens (jour de Paris) pour qu'aucune boucle ne rapporte à l'infini :
 *  – pièces : au plus 400 par jour, 10 parties rémunérées par jour ;
 *  – énergie : au plus 6 par jour ;
 *  – diamants : UNIQUEMENT pour des exploits exceptionnels, une seule fois dans la vie de la sauvegarde (45 au total) ;
 *  – cosmétique exclusif : une seule fois (record de 250 000).
 */
import type { FlipperState } from '../season/state';
import { OBJECTIVES, type GameStats } from './game';

export const DAILY_CAP = { coins: 400, energy: 6, games: 10 } as const;
export const EXCLUSIVE_CLOTH = 'hd-flipper-star';

export interface Payout {
  coins: number;
  energy: number;
  diamonds: number;
  cloth: string | null;
  /** Lignes lisibles pour l'écran de fin. */
  lines: string[];
  /** Nouveau record personnel. */
  record: boolean;
  /** Parties rémunérées aujourd'hui : plafond atteint ? */
  capped: boolean;
}

/** Objectifs exceptionnels : récompense en diamants, une fois pour toutes. */
const DIAMOND_GOALS: Record<string, number> = { multiball: 5, secret: 5 };
/** Paliers de score (succès à vie) : diamants. */
export const SCORE_MILESTONES: { id: string; score: number; diamonds: number; label: string }[] = [
  { id: 'score100k', score: 100_000, diamonds: 5, label: 'Score de 100 000' },
  { id: 'score250k', score: 250_000, diamonds: 10, label: 'Score de 250 000' },
  { id: 'score500k', score: 500_000, diamonds: 20, label: 'Score de 500 000' },
];

export const coinsForScore = (score: number): number => Math.min(60, Math.floor(Math.max(0, score) / 4000));

/**
 * Calcule la récompense ET met à jour l'état (jour, plafonds, records, objectifs à vie). `today` = AAAA-MM-JJ de Paris, `ownsCloth` :
 * l'objet exclusif est-il déjà possédé ? Le résultat n'est versé qu'une fois par l'appelant.
 */
export function settle(fs: FlipperState, today: string, score: number, stats: GameStats, objectives: string[], ownsCloth: (id: string) => boolean, level = 1): Payout {
  if (fs.day !== today) { fs.day = today; fs.paid = { coins: 0, energy: 0, diamonds: 0, games: 0 }; fs.dayDone = []; }
  const lines: string[] = [];
  let coins = 0, energy = 0, diamonds = 0, cloth: string | null = null;
  const capped = fs.paid.games >= DAILY_CAP.games;

  const record = score > fs.best;
  fs.games++;
  fs.totalScore += Math.max(0, Math.floor(score));
  if (record) fs.best = Math.floor(score);
  if (stats.maxCombo > fs.bestCombo) fs.bestCombo = stats.maxCombo;
  if (stats.maxMult > fs.bestMulti) fs.bestMulti = stats.maxMult;

  const coinRoom = (): number => Math.max(0, DAILY_CAP.coins - fs.paid.coins - coins);

  if (!capped) {
    fs.paid.games++;
    const sc = Math.min(coinsForScore(score), coinRoom());
    if (sc > 0) { coins += sc; lines.push(`Score : +${sc} pièces`); }
    // énergie : 2 à 60 000, 2 de plus à 150 000 (avec le plafond du jour)
    const wantE = (score >= 60_000 ? 2 : 0) + (score >= 150_000 ? 2 : 0);
    const e = Math.min(wantE, Math.max(0, DAILY_CAP.energy - fs.paid.energy));
    if (e > 0) { energy += e; lines.push(`+${e} énergie`); }
    // objectifs : première fois = 60 pièces (+ diamants pour les exploits), puis 15 pièces par objectif et par jour
    for (const id of objectives) {
      const def = OBJECTIVES.find((o) => o.id === id);
      if (!def) continue;
      if (!fs.done.includes(id)) {
        fs.done.push(id);
        const c = Math.min(60, coinRoom());
        if (c > 0) { coins += c; }
        const d = DIAMOND_GOALS[id] ?? 0;
        if (d > 0) { diamonds += d; }
        lines.push(`Objectif « ${def.text} » : première fois ! +${c} pièces${d ? ` +${d} diamants` : ''}`);
        if (!fs.dayDone.includes(id)) fs.dayDone.push(id);
      } else if (!fs.dayDone.includes(id)) {
        fs.dayDone.push(id);
        const c = Math.min(15, coinRoom());
        if (c > 0) { coins += c; lines.push(`Objectif du jour réussi : +${c} pièces`); }
      }
    }
  } else if (objectives.length || score > 0) {
    lines.push('Récompenses du jour atteintes : reviens demain ♡');
  }

  // niveaux réussis : première fois seulement (jamais répétable) ; 50 pièces (dans le plafond du jour), diamants aux niveaux 5, 8 et 12
  for (let n = 1; n < level; n++) {
    const id = `lvl${n}`;
    if (fs.done.includes(id)) continue;
    fs.done.push(id);
    const c = Math.min(50, coinRoom());
    if (c > 0) coins += c;
    const d = n === 5 ? 5 : n === 8 ? 8 : n === 11 ? 12 : 0;
    if (d > 0) diamonds += d;
    lines.push(`Niveau ${n} réussi : +${c} pièces${d ? ` +${d} diamants` : ''} ♡`);
  }
  // exploits à vie (diamants, une seule fois) : valables même après le plafond du jour — jamais répétables
  for (const m of SCORE_MILESTONES) {
    if (score >= m.score && !fs.done.includes(m.id)) {
      fs.done.push(m.id);
      diamonds += m.diamonds;
      lines.push(`${m.label} : +${m.diamonds} diamants ♡`);
    }
  }
  if (score >= 250_000 && !fs.done.includes('cloth250k')) {
    fs.done.push('cloth250k');
    if (!ownsCloth(EXCLUSIVE_CLOTH)) { cloth = EXCLUSIVE_CLOTH; lines.push('Accessoire exclusif : barrette étoilée ✦'); }
  }
  fs.paid.coins += coins; fs.paid.energy += energy; fs.paid.diamonds += diamonds;
  return { coins, energy, diamonds, cloth, lines, record, capped };
}
