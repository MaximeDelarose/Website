/**
 * v5 — « Endless 2.0 » : progression durable du mode infini, calendrier de cadeaux,
 * incidents du château, scène « Tindeur ». Données pures (aucun DOM) + nettoyage tolérant :
 * toute valeur invalide retombe sur sa valeur par défaut, on ne plante jamais.
 */
import { defaultNecklace, sanitizeNecklace, type NecklaceState } from '../events/necklace/state';
import { defaultAdvent, defaultFlipper, sanitizeAdvent, sanitizeFlipper, type AdventState, type FlipperState } from '../season/state';

export interface Endless2 {
  /** Générateurs : niveau d'amélioration (1..) et XP de maîtrise, par identifiant ('gen:flowers'…). */
  gens: Record<string, { level: number; xp: number }>;
  /** Objets découverts ("coll:niveau") — l'album ne perd jamais rien. */
  album: string[];
  /** Récompenses d'album déjà prises (clé libre du module). */
  albumClaimed: string[];
  /** Jauge de trésor : points en cours, coffres gagnés/ouverts, compteur de garantie. */
  treasure: { points: number; earned: number; opened: number; pity: number };
  /** Au plus 2 événements secondaires actifs ; progression sans date limite. */
  sec: { id: string; progress: number; goal: number; stage: number }[];
  secDone: Record<string, number>;
  /** Remplacements gratuits de commande disponibles + instant de la dernière recharge. */
  replaces: number;
  replaceTs: number;
  /** Améliorations permanentes achetées (ids libres du module). */
  perks: string[];
  /** Statistiques de drops par rareté et par type (pour tests / équilibrage). */
  drops: Record<string, number>;
  /** Fragments (pièces de puzzle du château, etc.). */
  fragments: Record<string, number>;
  /** Compteurs libres (fusions totales, commandes livrées…). */
  counters: Record<string, number>;
  /** Dernier niveau de « palier » de session affiché (objectifs court/moyen/long terme). */
  goalsSeen: string[];
  /** Plateau à zones et cases verrouillées : progression durable (facultatif ; sanitisé). */
  board?: BoardProgress;
}

/** Progression du plateau : zone atteinte, surprises posées / libérées par motif ; ne se réinitialise jamais avec une nouvelle partie. */
export interface BoardProgress {
  /** Zone développée (0 = départ). */
  zone: number;
  /** Nombre de séries de surprises déjà posées (graine des suivantes : une nouvelle partie reçoit de NOUVELLES surprises). */
  serial: number;
  /** Cases libérées par motif ('web', 'sand', 'chest', 'reward', 'energy', 'how:merge', 'how:order'…). */
  opened: Record<string, number>;
  /** Récompenses exclusives déjà obtenues (ids) : jamais reproposées. */
  claimed: string[];
}

export interface DailyState {
  /** Numéro de cycle (0 = premier). Les récompenses varient selon cycle % thèmes. */
  cycle: number;
  /** Prochain jour à réclamer dans le cycle, 0..6. */
  day: number;
  /** Date locale (AAAA-MM-JJ) de la dernière réclamation : empêche la double réclamation. */
  lastKey: string;
  /** Jours déjà réclamés dans le cycle courant. */
  claimed: number[];
  total: number;
}

export interface IncidentState {
  active: null | {
    id: string;
    /** Instant d'apparition (ms). */
    at: number;
    /** Temps de JEU ACTIF cumulé au moment du report (ms) ; −1 = pas reporté. */
    deferActive: number;
    /** Coût actuel en pièces (jamais plus que le plafond de l'incident). */
    cost: number;
    seed: number;
  };
  /** id → nombre de fois résolus. */
  done: Record<string, number>;
  lastAt: number;
  /** Temps de jeu actif cumulé (ms) — suivi par le planificateur. */
  activeMs: number;
  nextAtActive: number;
}

export interface TindeurState {
  /** Déjà déclenché automatiquement (une seule fois). */
  shown: boolean;
  choice: 'none' | 'keep' | 'uninstall';
  /** Icône visible dans le téléphone du jeu. */
  installed: boolean;
  at: number;
  /** Minutes de jeu actif consécutives (ms), remises à zéro à chaque pause longue. */
  streakMs: number;
  /** Essais de désinstallation refusés/acceptés : les deux premiers sont refusés par Auguste, le 3e désinstalle. */
  uninstallTries?: number;
}

/** Casino Royal : les jeux se jouent avec les PIÈCES du jeu (portefeuille unique) ; ici seulement les statistiques et les missions. */
export interface CasinoState {
  /** Cadeau d'ouverture déjà versé (première visite). */
  welcomed: boolean;
  /** Compteurs par jeu : { parties, gains, pertes, meilleur } (clés « roulette.parties »…). */
  stats: Record<string, number>;
  /** Derniers résultats (plafonné à 60) : jeu, mise, gain, instant. */
  history: { g: string; bet: number; win: number; at: number }[];
  /** Missions sans hasard déjà accomplies (récompenses exclusives garanties). */
  missions: string[];
}

/** Roue de cadeaux quotidienne : un tirage gratuit par jour (date locale). */
export interface WheelState { lastKey: string; spins: number; last: string }

/** Lieux à rénover (salon de thé, boutique de fleurs…) : étape et progression par objectif. */
export interface PlaceState { stage: number; progress: Record<string, number>; done: boolean; seen: boolean; choices: Record<string, string> }

/** Mode Libre : débloqué à la fin des cinq chapitres. */
export interface FreeState { unlocked: boolean; at: number; announced: boolean }

/** Applications du téléphone (données libres des modules ; chaque module nettoie les siennes). */
export interface AppsState {
  /** Tindeur jouable : profils vus, likes, matchs, conversations (v6 interne ; sanitisé par src/events/tindeur). */
  swipe: Record<string, unknown>;
  /** TikTak : publications, favoris, likes. */
  clips: Record<string, unknown>;
  /** Snapchien : stories, photos, brouillons. */
  snap: Record<string, unknown>;
  /** Carrière : récompenses et activités (compteurs libres). */
  career: Record<string, number>;
  /** Messages (conversations du téléphone) : sanitisé par src/apps/messages/engine.ts. */
  messages: Record<string, unknown>;
  /** Cerveau de conversation (Tindeur + Snapchien) : mémoire de chaque personnage, sanitisée par src/apps/brain/memory.ts. */
  brain: Record<string, unknown>;
}

/** Clients récurrents : commandes livrées (fidélité), dernière livraison, dernière réplique de remerciement, niveau de fidélité déjà fêté. */
export interface CustomerState { n: number; last: number; thanks: number; seenLevel: number }

export interface FunState {
  endless2: Endless2;
  daily: DailyState;
  incidents: IncidentState;
  tindeur: TindeurState;
  casino: CasinoState;
  wheel: WheelState;
  places: Record<string, PlaceState>;
  free: FreeState;
  apps: AppsState;
  /** « L'Éclat Éternel ♡ » : lancements, minuteur, invitation, progression de la scène, collier obtenu (sauvegarde locale). */
  necklace: NecklaceState;
  /** Notifications reçues (identifiants), pour ne pas les répéter. */
  notifs: string[];
  /** Fidélité des clients récurrents (identifiants de src/data/customers.ts). */
  customers: Record<string, CustomerState>;
  /** Téléphone du jeu : fond d'écran choisi (identifiant de phoneWallpapers.ts). */
  phone: { wallpaper: string };
  /** « Petites pensées ♡ » reçues (notifications quotidiennes) : historique local, 60 au plus ; `kept` = gardée par Radia. */
  thoughts: { at: number; text: string; idx?: number; kept?: boolean }[];
  /** Invitation « Une petite pensée pour toi, chaque jour » : montrée UNE seule fois (application installée). `later` / `refused` / `error` : on ne redemande jamais automatiquement. */
  pensee: { state: 'none' | 'later' | 'accepted' | 'refused' | 'error'; at: number };
  /** Simplification de l'économie : les anciens TICKETS (casino + événements) ont été convertis en pièces, UNE seule fois (1 ticket = 10 pièces). */
  economy: TicketsMerge;
  /** Calendrier de l'Avent : cases ouvertes par année (jamais retirées). */
  advent: AdventState;
  /** Flipper ♡ : records, objectifs, plafonds quotidiens de récompenses. */
  flipper: FlipperState;
}

/** `merged` : conversion faite ; `tickets` : tickets trouvés ; `coins` : pièces versées ; `seen` : message d'information déjà montré. */
export interface TicketsMerge { merged: boolean; tickets: number; coins: number; at: number; seen: boolean }
/** Taux déjà utilisé par l'ancienne caisse d'échange (100 pièces = 10 tickets) : 1 ticket = 10 pièces. */
export const COINS_PER_TICKET = 10;

export const defaultFun = (): FunState => ({
  endless2: {
    gens: {}, album: [], albumClaimed: [], treasure: { points: 0, earned: 0, opened: 0, pity: 0 },
    sec: [], secDone: {}, replaces: 2, replaceTs: 0, perks: [], drops: {}, fragments: {}, counters: {}, goalsSeen: [],
  },
  daily: { cycle: 0, day: 0, lastKey: '', claimed: [], total: 0 },
  incidents: { active: null, done: {}, lastAt: 0, activeMs: 0, nextAtActive: 0 },
  tindeur: { shown: false, choice: 'none', installed: true, at: 0, streakMs: 0 },
  casino: { welcomed: false, stats: {}, history: [], missions: [] },
  wheel: { lastKey: '', spins: 0, last: '' },
  places: {},
  free: { unlocked: false, at: 0, announced: false },
  apps: { swipe: {}, clips: {}, snap: {}, career: {}, messages: {}, brain: {} },
  customers: {},
  phone: { wallpaper: 'rose' },
  thoughts: [],
  pensee: { state: 'none', at: 0 },
  economy: { merged: true, tickets: 0, coins: 0, at: 0, seen: true },
  necklace: defaultNecklace(),
  notifs: [],
  advent: defaultAdvent(),
  flipper: defaultFlipper(),
});

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, d: number, lo = 0, hi = 1e12) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const str = (v: unknown, d = '', max = 80) => (typeof v === 'string' ? v.slice(0, max) : d);
const strArr = (v: unknown, max = 2000) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, max) : []);
function numRec(v: unknown, max = 400): Record<string, number> {
  const o: Record<string, number> = {};
  if (isObj(v)) for (const [k, x] of Object.entries(v).slice(0, max)) if (typeof x === 'number' && Number.isFinite(x)) o[k.slice(0, 60)] = x;
  return o;
}

export function sanitizeFun(raw: unknown): FunState {
  const d = defaultFun();
  if (!isObj(raw)) return d;
  const e = isObj(raw.endless2) ? raw.endless2 : {};
  if (isObj(e.gens)) for (const [k, g] of Object.entries(e.gens).slice(0, 40)) if (isObj(g)) d.endless2.gens[k.slice(0, 40)] = { level: Math.floor(num(g.level, 1, 1, 99)), xp: Math.floor(num(g.xp, 0, 0, 1e9)) };
  d.endless2.album = strArr(e.album);
  d.endless2.albumClaimed = strArr(e.albumClaimed);
  if (isObj(e.treasure)) d.endless2.treasure = { points: num(e.treasure.points, 0), earned: Math.floor(num(e.treasure.earned, 0)), opened: Math.floor(num(e.treasure.opened, 0)), pity: Math.floor(num(e.treasure.pity, 0, 0, 999)) };
  if (Array.isArray(e.sec)) {
    d.endless2.sec = e.sec.filter(isObj).slice(0, 2).map((s) => ({ id: str(s.id), progress: Math.floor(num(s.progress, 0)), goal: Math.max(1, Math.floor(num(s.goal, 1, 1))), stage: Math.floor(num(s.stage, 0, 0, 99)) })).filter((s) => s.id);
  }
  d.endless2.secDone = numRec(e.secDone);
  d.endless2.replaces = Math.floor(num(e.replaces, 2, 0, 9));
  d.endless2.replaceTs = num(e.replaceTs, 0, 0, 1e14);
  d.endless2.perks = strArr(e.perks, 200);
  d.endless2.drops = numRec(e.drops);
  d.endless2.fragments = numRec(e.fragments);
  d.endless2.counters = numRec(e.counters);
  d.endless2.goalsSeen = strArr(e.goalsSeen, 200);
  if (isObj(e.board)) d.endless2.board = { zone: Math.floor(num(e.board.zone, 0, 0, 9)), serial: Math.floor(num(e.board.serial, 0, 0, 1e6)), opened: numRec(e.board.opened, 40), claimed: strArr(e.board.claimed, 100) };

  if (isObj(raw.daily)) {
    const y = raw.daily;
    d.daily = {
      cycle: Math.floor(num(y.cycle, 0, 0, 9999)), day: Math.floor(num(y.day, 0, 0, 6)), lastKey: /^\d{4}-\d{2}-\d{2}$/.test(str(y.lastKey)) ? str(y.lastKey) : '',
      claimed: Array.isArray(y.claimed) ? [...new Set(y.claimed.filter((n): n is number => Number.isInteger(n) && n >= 0 && n <= 6))] : [],
      total: Math.floor(num(y.total, 0, 0, 99999)),
    };
  }
  if (isObj(raw.incidents)) {
    const i = raw.incidents;
    const a = isObj(i.active) && str(i.active.id) ? { id: str(i.active.id), at: num(i.active.at, 0, 0, 1e14), deferActive: num(i.active.deferActive, -1, -1), cost: Math.floor(num(i.active.cost, 0, 0, 100000)), seed: Math.floor(num(i.active.seed, 1, 0, 2 ** 31)) } : null;
    d.incidents = { active: a, done: numRec(i.done), lastAt: num(i.lastAt, 0, 0, 1e14), activeMs: num(i.activeMs, 0), nextAtActive: num(i.nextAtActive, 0) };
  }
  if (isObj(raw.tindeur)) {
    const t = raw.tindeur;
    d.tindeur = {
      shown: t.shown === true, choice: t.choice === 'keep' || t.choice === 'uninstall' ? t.choice : 'none',
      installed: t.installed !== false && t.choice !== 'uninstall', at: num(t.at, 0, 0, 1e14), streakMs: num(t.streakMs, 0), uninstallTries: Math.floor(num(t.uninstallTries, 0, 0, 99)),
    };
  }
  if (isObj(raw.casino)) {
    const c = raw.casino;
    // les compteurs propres aux tickets (totaux par source, privilèges) n'ont plus de raison d'être : on les écarte
    const st = numRec(c.stats); for (const k of Object.keys(st)) if (/^(src|priv)\./.test(k)) delete st[k];
    d.casino = {
      welcomed: c.welcomed === true,
      stats: st, missions: strArr(c.missions, 200),
      history: Array.isArray(c.history) ? c.history.filter(isObj).slice(-60).map((h) => ({ g: str(h.g, '', 20), bet: Math.floor(num(h.bet, 0, 0, 1e9)), win: Math.floor(num(h.win, 0, 0, 1e9)), at: num(h.at, 0, 0, 1e14) })) : [],
    };
  }
  // anciens tickets (casino : en poche + sur la table ; événements du mode libre) : comptés ici, convertis en pièces par `mergeTickets` (schema.ts)
  const em = isObj(raw.economy) ? raw.economy : null;
  if (em && em.merged === true) d.economy = { merged: true, tickets: Math.floor(num(em.tickets, 0, 0, 1e10)), coins: Math.floor(num(em.coins, 0, 0, 1e12)), at: num(em.at, 0, 0, 1e14), seen: em.seen === true };
  else {
    const cc = isObj(raw.casino) ? raw.casino : {};
    d.economy = { merged: false, tickets: Math.floor(num(cc.chips, 0, 0, 1e9)) + Math.floor(num(cc.bring, 0, 0, 1e9)) + Math.floor(num(e.tickets, 0, 0, 99999)), coins: 0, at: 0, seen: false };
  }
  if (isObj(raw.customers)) {
    for (const [k, v] of Object.entries(raw.customers).slice(0, 60)) {
      if (!isObj(v)) continue;
      d.customers[k.slice(0, 30)] = { n: Math.floor(num(v.n, 0, 0, 99999)), last: Math.min(1e14, num(v.last, 0, 0, 1e14)), thanks: Math.floor(num(v.thanks, -1, -1, 99)), seenLevel: Math.floor(num(v.seenLevel, 1, 1, 5)) };
    }
  }
  if (isObj(raw.wheel)) d.wheel = { lastKey: /^\d{4}-\d{2}-\d{2}$/.test(str(raw.wheel.lastKey)) ? str(raw.wheel.lastKey) : '', spins: Math.floor(num(raw.wheel.spins, 0, 0, 99999)), last: str(raw.wheel.last, '', 60) };
  if (isObj(raw.places)) {
    for (const [k, v] of Object.entries(raw.places).slice(0, 40)) {
      if (!isObj(v)) continue;
      const ch: Record<string, string> = {};
      if (isObj(v.choices)) for (const [a, b] of Object.entries(v.choices).slice(0, 20)) if (typeof b === 'string') ch[a.slice(0, 30)] = b.slice(0, 40);
      d.places[k.slice(0, 40)] = { stage: Math.floor(num(v.stage, 0, 0, 99)), progress: numRec(v.progress, 60), done: v.done === true, seen: v.seen === true, choices: ch };
    }
  }
  if (isObj(raw.free)) d.free = { unlocked: raw.free.unlocked === true, at: num(raw.free.at, 0, 0, 1e14), announced: raw.free.announced === true };
  d.necklace = sanitizeNecklace(raw.necklace);
  if (isObj(raw.apps)) {
    const o = (v: unknown): Record<string, unknown> => { try { return isObj(v) && JSON.stringify(v).length < 400_000 ? (JSON.parse(JSON.stringify(v)) as Record<string, unknown>) : {}; } catch { return {}; } };
    d.apps = { swipe: o(raw.apps.swipe), clips: o(raw.apps.clips), snap: o(raw.apps.snap), career: numRec(raw.apps.career), messages: o(raw.apps.messages), brain: o(raw.apps.brain) };
  }
  if (isObj(raw.phone) && typeof raw.phone.wallpaper === 'string') d.phone = { wallpaper: raw.phone.wallpaper.slice(0, 24) };
  if (Array.isArray(raw.thoughts)) d.thoughts = raw.thoughts.filter(isObj).slice(-60).map((t) => ({ at: num(t.at, 0, 0, 1e15), text: typeof t.text === 'string' ? t.text.slice(0, 700) : '', ...(typeof t.idx === 'number' && Number.isFinite(t.idx) ? { idx: Math.floor(t.idx) } : {}), ...(t.kept === true ? { kept: true } : {}) })).filter((t) => t.text);
  if (isObj(raw.pensee)) { const st = raw.pensee.state; d.pensee = { state: st === 'later' || st === 'accepted' || st === 'refused' || st === 'error' ? st : 'none', at: num(raw.pensee.at, 0, 0, 1e15) }; }
  d.notifs = strArr(raw.notifs, 300);
  d.advent = sanitizeAdvent(raw.advent);
  d.flipper = sanitizeFlipper(raw.flipper);
  return d;
}

/**
 * Convertit UNE seule fois les anciens tickets en pièces (1 ticket = 10 pièces, le taux de l'ancienne caisse d'échange) et marque la
 * conversion : un second chargement, une réimportation de la même sauvegarde ou un rechargement ne peuvent donc rien dupliquer.
 * Les pièces vont dans l'unique portefeuille (`world.res.coins`, plafonné comme partout à 999 999 999). Renvoie les pièces versées.
 */
export function mergeTickets(fun: FunState, res: { coins: number }, now: number = Date.now()): number {
  const e = fun.economy;
  if (e.merged) return 0;
  const want = Math.max(0, e.tickets) * COINS_PER_TICKET;
  const room = Math.max(0, 999_999_999 - res.coins);
  const add = Math.min(want, room);
  res.coins += add;
  fun.economy = { merged: true, tickets: e.tickets, coins: add, at: now, seen: e.tickets <= 0 };
  return add;
}
