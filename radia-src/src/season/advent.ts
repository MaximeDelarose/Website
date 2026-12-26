/**
 * Calendrier de l'Avent : 24 cases (1er → 24 décembre, heure de Paris), une récompense gratuite par case.
 * Logique PURE (aucun DOM) : table de récompenses, état d'une case, ouverture. Rien n'est jamais retiré à Radia.
 *
 * Économie (voir docs/NOEL.md) : au total ≈ 2 350 pièces, 160 diamants, 30 énergie + 12 objets de la collection d'hiver,
 * soit à peu près le rythme des cadeaux quotidiens, sur 24 jours. Les objets déjà possédés sont convertis en pièces par le
 * système de récompenses (moitié du prix), comme partout ailleurs.
 */
import type { GiftRarity, Reward } from '../ui/rewards/types';
import type { AdventState } from './state';
import { adventInfo } from './clock';

export interface AdventDay { n: number; title: string; rarity: GiftRarity; rewards: Reward[]; note?: string }

const coins = (qty: number): Reward => ({ type: 'coins', qty });
const dia = (qty: number): Reward => ({ type: 'diamonds', qty });
const nrg = (qty: number): Reward => ({ type: 'energy', qty });
const cloth = (id: string): Reward => ({ type: 'cloth', id, qty: 1 });
const furn = (id: string): Reward => ({ type: 'furniture', id, qty: 1 });
const D = (n: number, title: string, rarity: GiftRarity, rewards: Reward[], note?: string): AdventDay => ({ n, title, rarity, rewards, note });

export const ADVENT: AdventDay[] = [
  D(1, 'Une première bourse', 'common', [coins(200)]),
  D(2, 'Un peu d\'énergie', 'common', [nrg(15)]),
  D(3, 'Le bonnet du Père Noël', 'uncommon', [cloth('hd-noel-santa')]),
  D(4, 'Des diamants', 'uncommon', [dia(15)]),
  D(5, 'Une pile de cadeaux', 'uncommon', [furn('gift-pile')]),
  D(6, 'Une bourse et un coup de pouce', 'common', [coins(250), nrg(5)]),
  D(7, 'Une écharpe toute douce', 'uncommon', [cloth('ac-noel-scarf')]),
  D(8, 'Des diamants', 'rare', [dia(20)]),
  D(9, 'Une couronne de Noël', 'uncommon', [furn('xmas-wreath')]),
  D(10, 'Une belle bourse', 'rare', [coins(300)]),
  D(11, 'Le pull de Noël', 'rare', [cloth('top-noel-sweater')]),
  D(12, 'Diamants et énergie', 'rare', [dia(25), nrg(10)], 'La moitié du chemin, mon cœur ♡'),
  D(13, 'Une boule à neige', 'uncommon', [furn('snow-globe')]),
  D(14, 'Une bourse généreuse', 'rare', [coins(400)]),
  D(15, 'Un bonnet à pompon', 'uncommon', [cloth('hd-noel-beanie')]),
  D(16, 'Une guirlande lumineuse', 'rare', [furn('xmas-lights')]),
  D(17, 'Des diamants', 'rare', [dia(30)]),
  D(18, 'Des boucles en flocons', 'rare', [cloth('ea-noel-snow')]),
  D(19, 'Une grosse bourse', 'epic', [coins(500)]),
  D(20, 'Un tapis flocon', 'rare', [furn('rug-noel')]),
  D(21, 'Le serre-tête de renne', 'epic', [cloth('hd-noel-antlers')], 'Exclusif du calendrier ♡'),
  D(22, 'Diamants et pièces', 'epic', [dia(40), coins(200)]),
  D(23, 'Le sapin illuminé', 'epic', [furn('xmas-tree')], 'Demain, c\'est presque Noël…'),
  D(24, 'La nuit de Noël ♡', 'legendary', [cloth('dr-noel-snow'), furn('xmas-fireplace'), coins(500), dia(30)], 'Joyeux Noël, ma Radia ♡'),
];

export type BoxState = 'opened' | 'available' | 'locked';

/** État d'une case : ouverte, ouvrable (jour atteint ou passé : on peut rattraper une case manquée), ou verrouillée. */
export function boxState(state: AdventState, year: number, n: number, unlocked: number): BoxState {
  if (state[String(year)]?.opened.includes(n)) return 'opened';
  return n <= unlocked ? 'available' : 'locked';
}

export function openedCount(state: AdventState, year: number): number { return state[String(year)]?.opened.length ?? 0; }
export function availableCount(state: AdventState, year: number, unlocked: number): number {
  let k = 0;
  for (let n = 1; n <= Math.min(24, unlocked); n++) if (boxState(state, year, n, unlocked) === 'available') k++;
  return k;
}

export type OpenResult = { ok: true; day: AdventDay } | { ok: false; reason: 'locked' | 'already' | 'range' | 'offline' };

/**
 * Ouvre la case `n` à l'instant de CONFIANCE `trustedMs` (jamais l'horloge du téléphone seule). Marque la case AVANT de verser quoi que ce soit :
 * un second appel (double clic, rechargement) répond `already`. Renvoie la récompense à donner.
 */
export function openBox(state: AdventState, n: number, trustedMs: number, trusted: boolean): OpenResult {
  if (!Number.isInteger(n) || n < 1 || n > 24) return { ok: false, reason: 'range' };
  if (!trusted) return { ok: false, reason: 'offline' };
  const info = adventInfo(trustedMs);
  if (!info.visible || n > info.unlocked) return { ok: false, reason: 'locked' };
  const key = String(info.year);
  const y = state[key] ?? (state[key] = { opened: [], at: 0 });
  if (y.opened.includes(n)) return { ok: false, reason: 'already' };
  y.opened.push(n);
  y.opened.sort((a, b) => a - b);
  y.at = Math.max(y.at, trustedMs);
  return { ok: true, day: ADVENT[n - 1] };
}
