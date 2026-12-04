/**
 * Calendrier de Noël : dates à l'heure de PARIS et heure « de confiance ».
 *
 * Anti-triche du calendrier de l'Avent : l'horloge du téléphone n'est jamais crue seule. On lit l'en-tête HTTP `Date` du serveur
 * (requête `version.json`, sans cache), on en déduit un décalage (serveur − téléphone) rangé dans le stockage local ; l'heure de
 * confiance = horloge du téléphone + décalage. Changer l'heure du téléphone ne change donc PAS l'heure de confiance.
 * Hors ligne : on réutilise le dernier décalage connu pendant 36 h au plus ; sans décalage récent, le calendrier attend le réseau.
 */

export interface Ymd { y: number; m: number; d: number }

const fmt = (() => {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }); } catch { return null; }
})();

/** Année / mois / jour à Paris pour un instant (ms). Repli UTC+1 si Intl est absent (jamais en pratique sur iPhone). */
export function parisYmd(ms: number): Ymd {
  if (fmt) {
    const parts = fmt.formatToParts(new Date(ms));
    const g = (t: string): number => Number(parts.find((p) => p.type === t)?.value ?? 0);
    return { y: g('year'), m: g('month'), d: g('day') };
  }
  const dt = new Date(ms + 3600_000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}
export const parisKey = (ms: number): string => { const t = parisYmd(ms); return `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}`; };

/** Fenêtre de la période de Noël : du 1er décembre au 6 janvier inclus (heure de Paris). */
export function inSeasonWindow(ms: number): boolean {
  const t = parisYmd(ms);
  return t.m === 12 || (t.m === 1 && t.d <= 6);
}

export interface AdventInfo {
  /** Année du calendrier (celle du mois de décembre). */
  year: number;
  /** Nombre de cases ouvrables à cet instant : 0 (avant le 1er) … 24 (à partir du 24). */
  unlocked: number;
  /** Le calendrier est affiché (1er décembre → 6 janvier). */
  visible: boolean;
}

export function adventInfo(ms: number): AdventInfo {
  const t = parisYmd(ms);
  if (t.m === 12) return { year: t.y, unlocked: Math.min(24, t.d), visible: true };
  if (t.m === 1 && t.d <= 6) return { year: t.y - 1, unlocked: 24, visible: true };
  return { year: t.m > 6 ? t.y : t.y - 1, unlocked: 0, visible: false };
}

// ------------------------------------------------------------------ heure de confiance
const KEY = 'radia.tt';
const MAX_AGE = 36 * 3600_000;
interface Trust { server: number; device: number }
let mem: Trust | null = null;
let syncedThisSession = false;

const isLocal = (): boolean => { try { return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); } catch { return false; } };

/** Date forcée pour les essais : uniquement sur localhost (jamais en ligne), via `localStorage['radia.debug.date']` = AAAA-MM-JJ[THH:MM]. */
export function debugNow(): number | null {
  if (!isLocal()) return null;
  try {
    const v = localStorage.getItem('radia.debug.date');
    if (!v) return null;
    const t = Date.parse(/T/.test(v) ? v : `${v}T12:00:00+01:00`);
    return Number.isFinite(t) ? t : null;
  } catch { return null; }
}

function load(): Trust | null {
  if (mem) return mem;
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null') as Trust | null;
    if (o && Number.isFinite(o.server) && Number.isFinite(o.device)) mem = o;
  } catch { /* stockage indisponible */ }
  return mem;
}
function store(t: Trust): void { mem = t; try { localStorage.setItem(KEY, JSON.stringify(t)); } catch { /* ignore */ } }

/** Décodage pur de l'en-tête `Date` + calcul du décalage (testé). */
export function offsetFromHeader(dateHeader: string | null, t0: number, t1: number): Trust | null {
  if (!dateHeader) return null;
  const server = Date.parse(dateHeader);
  if (!Number.isFinite(server)) return null;
  // l'en-tête a une précision d'une seconde : on suppose le milieu de l'aller-retour + 500 ms
  const device = Math.round((t0 + t1) / 2);
  return { server: server + 500, device };
}

/** Synchronise l'heure de confiance (réseau). Renvoie vrai si un décalage frais est connu. */
export async function syncServerTime(): Promise<boolean> {
  if (debugNow() !== null) return true;
  try {
    const t0 = Date.now();
    const res = await fetch(new URL(`version.json?_=${t0}`, document.baseURI).href, { cache: 'no-store' });
    const t1 = Date.now();
    const tr = offsetFromHeader(res.headers.get('date'), t0, t1);
    if (!tr) return false;
    store(tr);
    syncedThisSession = true;
    return true;
  } catch { return false; }
}

export interface TrustedNow { ms: number; ok: boolean; fresh: boolean }

/** Heure de confiance : `ok` faux = impossible de la garantir (calendrier en attente du réseau). */
export function trustedNow(deviceNow: number = Date.now()): TrustedNow {
  const dbg = debugNow();
  if (dbg !== null) return { ms: dbg, ok: true, fresh: true };
  const tr = load();
  if (!tr) return { ms: deviceNow, ok: false, fresh: false };
  const elapsed = deviceNow - tr.device;
  // l'horloge du téléphone a reculé, ou le décalage est trop ancien : on ne peut plus se fier à lui hors ligne
  if (elapsed < 0 || (elapsed > MAX_AGE && !syncedThisSession)) return { ms: tr.server + Math.max(0, elapsed), ok: false, fresh: false };
  return { ms: tr.server + elapsed, ok: true, fresh: syncedThisSession };
}

/** Pour les tests : remet l'état interne à zéro. */
export function _resetClock(): void { mem = null; syncedThisSession = false; }
export function _setTrust(t: Trust | null): void { mem = t; }
