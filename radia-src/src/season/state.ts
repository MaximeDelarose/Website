/** État sauvegardé de la saison de Noël (calendrier de l'Avent) et du Flipper. Fonctions pures + nettoyage tolérant. */

export interface AdventYear {
  /** Cases déjà ouvertes (1..24). Jamais retirées. */
  opened: number[];
  /** Instant de confiance de la dernière ouverture (ms). */
  at: number;
}
export type AdventState = Record<string, AdventYear>;

/** Jour du Flipper : plafonds de récompenses renouvelés chaque jour (date de Paris). */
export interface FlipperState {
  best: number;
  games: number;
  totalScore: number;
  /** Objectifs déjà accomplis AU TOTAL (succès) : ids. */
  done: string[];
  /** Jour courant (AAAA-MM-JJ) et récompenses déjà versées aujourd'hui. */
  day: string;
  paid: { coins: number; energy: number; diamonds: number; games: number };
  /** Objectifs du jour déjà validés (ids). */
  dayDone: string[];
  /** Meilleures valeurs d'une partie (pour l'affichage). */
  bestCombo: number;
  bestMulti: number;
}

export const defaultFlipper = (): FlipperState => ({ best: 0, games: 0, totalScore: 0, done: [], day: '', paid: { coins: 0, energy: 0, diamonds: 0, games: 0 }, dayDone: [], bestCombo: 0, bestMulti: 1 });
export const defaultAdvent = (): AdventState => ({});

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, d: number, lo = 0, hi = 1e12): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const strArr = (v: unknown, max = 60): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').map((s) => s.slice(0, 40)).slice(0, max) : []);

export function sanitizeAdvent(raw: unknown): AdventState {
  const out: AdventState = {};
  if (!isObj(raw)) return out;
  for (const [k, v] of Object.entries(raw).slice(0, 10)) {
    if (!/^\d{4}$/.test(k) || !isObj(v)) continue;
    const opened = Array.isArray(v.opened) ? [...new Set(v.opened.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 24))].sort((a, b) => a - b) : [];
    out[k] = { opened, at: num(v.at, 0, 0, 1e15) };
  }
  return out;
}

export function sanitizeFlipper(raw: unknown): FlipperState {
  const d = defaultFlipper();
  if (!isObj(raw)) return d;
  d.best = Math.floor(num(raw.best, 0, 0, 1e10));
  d.games = Math.floor(num(raw.games, 0, 0, 1e7));
  d.totalScore = Math.floor(num(raw.totalScore, 0, 0, 1e13));
  d.done = strArr(raw.done);
  d.day = typeof raw.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.day) ? raw.day : '';
  if (isObj(raw.paid)) d.paid = { coins: Math.floor(num(raw.paid.coins, 0, 0, 1e6)), energy: Math.floor(num(raw.paid.energy, 0, 0, 1e4)), diamonds: Math.floor(num(raw.paid.diamonds, 0, 0, 1e4)), games: Math.floor(num(raw.paid.games, 0, 0, 1e4)) };
  d.dayDone = strArr(raw.dayDone);
  d.bestCombo = Math.floor(num(raw.bestCombo, 0, 0, 1e6));
  d.bestMulti = Math.floor(num(raw.bestMulti, 1, 1, 99));
  return d;
}
