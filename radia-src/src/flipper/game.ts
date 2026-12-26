/**
 * Flipper ♡ — règles de la partie (pures, déterministes) : score, combos, multiplicateur, étoiles, couloirs, rampe, zone secrète,
 * multibille, billes perdues / sauvées, objectifs. La physique vient de physics.ts, la géométrie de board.ts ; l'affichage, le son et
 * les vibrations lisent les `Fx` renvoyés par `update` (aucun effet de bord ici).
 */
import { LEVELS, MAX_LEVEL, kickOf, levelDef } from './levels';
import { DIAMONDS, BUMPERS, bumperCollider, LANES, MID_X, PLUNGER, STARS, newWorld } from './board';
import { type Ball, type PhysEvent, type World, inLane, newBall, setFlipper, stepWorld } from './physics';

export const BALLS_PER_GAME = 3;
export const COMBO_WINDOW = 1.6; // s
export const SAVER_SECONDS = 8;
export const LAUNCH_MIN = 1060, LAUNCH_MAX = 1430;

export type FxTone = 'info' | 'good' | 'big' | 'jackpot';
export type Fx =
  | { t: 'score'; pts: number; x: number; y: number; big: boolean }
  | { t: 'bumper'; id: string; x: number; y: number; speed: number }
  | { t: 'sling'; side: 'l' | 'r'; x: number; y: number }
  | { t: 'wall'; speed: number; x: number; y: number }
  | { t: 'flip'; side: 'L' | 'R'; speed: number; x: number; y: number }
  | { t: 'flipper'; side: 'L' | 'R'; up: boolean }
  | { t: 'light'; id: string; x: number; y: number; kind: 'star' | 'lane' | 'diamond' }
  | { t: 'combo'; n: number; x: number; y: number }
  | { t: 'banner'; text: string; sub?: string; tone: FxTone }
  | { t: 'multiplier'; n: number }
  | { t: 'ramp'; lit: boolean; x: number; y: number }
  | { t: 'secret'; x: number; y: number }
  | { t: 'multiball'; on: boolean }
  | { t: 'launch'; power: number }
  | { t: 'drain'; saved: boolean; multi: boolean }
  | { t: 'nudge' }
  | { t: 'objective'; id: string; text: string }
  | { t: 'level'; n: number; name: string }
  | { t: 'over' };

export interface ObjectiveDef { id: string; text: string; done: (g: FlipperGame) => boolean }

export const OBJECTIVES: ObjectiveDef[] = [
  { id: 'bumpers3', text: 'Touche 3 bumpers différents', done: (g) => g.stats.bumperSet.size >= 3 },
  { id: 'combo5', text: 'Fais un combo de 5', done: (g) => g.stats.maxCombo >= 5 },
  { id: 'stars', text: 'Allume les 5 étoiles ★', done: (g) => g.stats.starsDone >= 1 },
  { id: 'mult', text: 'Active le multiplicateur ×2', done: (g) => g.stats.maxMult >= 2 },
  { id: 'ramp', text: 'Réussis la rampe dorée', done: (g) => g.stats.ramps >= 1 },
  { id: 'multiball', text: 'Lance la multibille', done: (g) => g.stats.multiballs >= 1 },
  { id: 'secret', text: 'Trouve la zone secrète ♡', done: (g) => g.stats.secrets >= 1 },
];

export interface GameStats {
  bumperSet: Set<string>;
  bumperHits: number;
  maxCombo: number;
  maxMult: number;
  starsDone: number;
  lanesDone: number;
  ramps: number;
  secrets: number;
  multiballs: number;
  saved: number;
  diamondsDone: number;
}

export interface FlipperGame {
  w: World;
  phase: 'ready' | 'playing' | 'over';
  /** Billes restantes, y compris celle en jeu / prête. */
  balls: number;
  ballNo: number;
  score: number;
  mult: number;
  combo: number;
  comboT: number;
  stars: boolean[];
  lanes: boolean[];
  diamonds: boolean[];
  rampLit: boolean;
  rampT: number;
  secretT: number;
  multiball: boolean;
  saver: number;
  /** Une bille ne peut être sauvée qu'UNE fois (sinon une boucle sauve / relance à l'infini). */
  saveUsed: boolean;
  level: number;
  /** Bumpers du plateau (3 de base + ceux gagnés avec les niveaux). */
  bumpers: { id: string; x: number; y: number; r: number }[];
  /** Relance automatique d'une bille sauvée. */
  autoLaunch: number;
  /** Chrono de la bille en cours (s). */
  ballTime: number;
  time: number;
  stats: GameStats;
  /** Objectifs déjà accomplis dans CETTE partie. */
  doneObj: string[];
  fx: Fx[];
}

export function newGame(seed = 1): FlipperGame {
  const w = newWorld(seed);
  const g: FlipperGame = {
    w, phase: 'ready', balls: BALLS_PER_GAME, ballNo: 1, score: 0, mult: 1, combo: 0, comboT: 0,
    stars: STARS.map(() => false), lanes: LANES.map(() => false), diamonds: DIAMONDS.map(() => false),
    rampLit: false, rampT: 0, secretT: 0, multiball: false, saver: 0, saveUsed: false, level: 1, bumpers: BUMPERS.map((b) => ({ ...b })), autoLaunch: 0, ballTime: 0, time: 0,
    stats: { bumperSet: new Set(), bumperHits: 0, maxCombo: 0, maxMult: 1, starsDone: 0, lanesDone: 0, ramps: 0, secrets: 0, multiballs: 0, saved: 0, diamondsDone: 0 },
    doneObj: [], fx: [],
  };
  prepareBall(g);
  return g;
}

/** Remet une bille dans le couloir de lancement. */
function prepareBall(g: FlipperGame): void {
  g.w.balls = [];
  newBall(g.w, PLUNGER.x, PLUNGER.y, 0, 0);
  g.phase = 'ready';
  g.saver = 0; g.ballTime = 0; g.combo = 0; g.comboT = 0;
  g.multiball = false; g.rampT = 0;
  g.w.sensors.forEach((s) => { if (s.tag === 'secret') s.enabled = g.secretT > 0; });
}

export const currentObjective = (g: FlipperGame): ObjectiveDef | null => OBJECTIVES.find((o) => !g.doneObj.includes(o.id)) ?? null;

const push = (g: FlipperGame, fx: Fx): void => { g.fx.push(fx); };

/** Ajoute des points : multiplicateur, combo (+5 % par maillon, plafonné), ×2 en multibille. */
function award(g: FlipperGame, base: number, x: number, y: number, chain = true): number {
  if (chain) {
    g.combo = g.comboT > 0 ? g.combo + 1 : 1;
    g.comboT = COMBO_WINDOW;
    if (g.combo > g.stats.maxCombo) g.stats.maxCombo = g.combo;
    if (g.combo === 5 || g.combo === 10 || g.combo === 15 || (g.combo >= 20 && g.combo % 10 === 0)) {
      push(g, { t: 'combo', n: g.combo, x, y });
      push(g, { t: 'banner', text: `COMBO ×${g.combo}`, sub: g.combo >= 10 ? 'Incroyable ♡' : 'Continue !', tone: g.combo >= 10 ? 'jackpot' : 'big' });
    }
  }
  const f = 1 + Math.min(g.combo, 20) * 0.05;
  const pts = Math.round((base * g.mult * f * (g.multiball ? 2 : 1)) / 10) * 10;
  g.score += pts;
  push(g, { t: 'score', pts, x, y, big: pts >= 5000 });
  return pts;
}

function checkObjectives(g: FlipperGame): void {
  for (const o of OBJECTIVES) {
    if (g.doneObj.includes(o.id) || !o.done(g)) continue;
    g.doneObj.push(o.id);
    push(g, { t: 'objective', id: o.id, text: o.text });
    push(g, { t: 'banner', text: 'Objectif réussi ♡', sub: o.text, tone: 'good' });
  }
}

/** Pression d'un bouton : bat le batteur et fait tourner les couloirs allumés (changement de couloir). */
export function press(g: FlipperGame, side: 'L' | 'R', held: boolean): void {
  if (g.phase === 'over') return;
  if (setFlipper(g.w, side, held)) {
    push(g, { t: 'flipper', side, up: held });
    if (held && g.phase === 'playing') {
      const l = g.lanes;
      g.lanes = side === 'L' ? [...l.slice(1), l[0]] : [l[l.length - 1], ...l.slice(0, -1)];
    }
  }
}

/** Tir : `power` ∈ [0,1]. Ne fait rien si une bille n'attend pas. */
export function launch(g: FlipperGame, power: number): boolean {
  if (g.phase !== 'ready') return false;
  const b = g.w.balls[0];
  if (!b) return false;
  const p = Math.min(1, Math.max(0, power));
  b.vy = -(LAUNCH_MIN + (LAUNCH_MAX - LAUNCH_MIN) * p);
  b.vx = 0;
  g.phase = 'playing';
  g.saver = g.saveUsed ? 0 : g.ballNo <= 1 ? SAVER_SECONDS : SAVER_SECONDS - 2;
  push(g, { t: 'launch', power: p });
  return true;
}

function startMultiball(g: FlipperGame, x: number, y: number): void {
  g.multiball = true;
  g.stats.multiballs++;
  g.saver = Math.max(g.saver, 10);
  const extra = [-60, 60];
  extra.forEach((dx, i) => newBall(g.w, MID_X + dx, 150 + i * 20, dx * 1.5, 120));
  push(g, { t: 'multiball', on: true });
  push(g, { t: 'banner', text: 'MULTIBILLE !', sub: 'Points ×2 · bille sauvée 10 s', tone: 'jackpot' });
  award(g, 5000, x, y, false);
}

function onSensor(g: FlipperGame, e: Extract<PhysEvent, { t: 'sensor' }>): void {
  const s = e.tag;
  if (s === 'star') {
    const i = STARS.findIndex((x) => x.id === e.id);
    if (i < 0) return;
    if (!g.stars[i]) {
      g.stars[i] = true;
      push(g, { t: 'light', id: e.id, x: e.x, y: e.y, kind: 'star' });
      award(g, 1000, e.x, e.y);
      if (g.stars.every(Boolean)) {
        g.stars = g.stars.map(() => false);
        g.stats.starsDone++;
        g.rampLit = true;
        push(g, { t: 'banner', text: 'ÉTOILES ★★★★★', sub: 'La rampe dorée est allumée !', tone: 'big' });
        award(g, 10000, e.x, e.y, false);
        push(g, { t: 'ramp', lit: true, x: 34, y: 250 });
      }
    } else award(g, 100, e.x, e.y);
  } else if (s === 'lane') {
    const i = LANES.findIndex((x) => x.id === e.id);
    if (i < 0) return;
    if (!g.lanes[i]) {
      g.lanes[i] = true;
      push(g, { t: 'light', id: e.id, x: e.x, y: e.y, kind: 'lane' });
      award(g, 500, e.x, e.y);
      if (g.lanes.every(Boolean)) {
        g.lanes = g.lanes.map(() => false);
        g.stats.lanesDone++;
        if (g.mult < 5) g.mult++;
        if (g.mult > g.stats.maxMult) g.stats.maxMult = g.mult;
        push(g, { t: 'multiplier', n: g.mult });
        push(g, { t: 'banner', text: `MULTIPLICATEUR ×${g.mult}`, sub: 'Chaque point compte plus ♡', tone: 'big' });
        award(g, 2000, e.x, e.y, false);
      }
    } else award(g, 100, e.x, e.y);
  } else if (s === 'ramp-entry') {
    g.rampT = 3.6;
  } else if (s === 'ramp-exit') {
    if (g.rampT > 0) {
      g.rampT = 0;
      g.stats.ramps++;
      const lit = g.rampLit;
      g.rampLit = false;
      push(g, { t: 'ramp', lit, x: e.x, y: e.y });
      push(g, { t: 'banner', text: lit ? 'RAMPE DORÉE ♡' : 'Rampe !', sub: lit ? '+15 000' : '+5 000', tone: lit ? 'jackpot' : 'good' });
      award(g, lit ? 15000 : 5000, e.x, e.y);
      if (g.secretT <= 0) {
        g.secretT = 25;
        g.w.sensors.forEach((x) => { if (x.tag === 'secret') x.enabled = true; });
        push(g, { t: 'banner', text: 'Un passage s\'ouvre…', sub: 'Refais la rampe ♡', tone: 'info' });
      }
    }
  } else if (s === 'secret') {
    const b = g.w.balls.find((x) => x.id === e.ball);
    if (b && b.held === 0) {
      b.held = 0.9;
      b.x = e.x; b.y = e.y;
      g.secretT = 0;
      g.w.sensors.forEach((x) => { if (x.tag === 'secret') x.enabled = false; });
      g.stats.secrets++;
      push(g, { t: 'secret', x: e.x, y: e.y });
      push(g, { t: 'banner', text: 'ZONE SECRÈTE ♡', sub: '+25 000', tone: 'jackpot' });
      award(g, 25000, e.x, e.y);
    }
  }
}

function onHit(g: FlipperGame, e: Extract<PhysEvent, { t: 'hit' }>): void {
  if (e.tag === 'bumper') {
    g.stats.bumperSet.add(e.id); g.stats.bumperHits++;
    push(g, { t: 'bumper', id: e.id, x: e.x, y: e.y, speed: e.speed });
    award(g, 100, e.x, e.y);
  } else if (e.tag === 'sling') {
    push(g, { t: 'sling', side: e.id.endsWith('-l') ? 'l' : 'r', x: e.x, y: e.y });
    award(g, 50, e.x, e.y);
  } else if (e.tag === 'diamond') {
    const i = DIAMONDS.findIndex((x) => x.id === e.id);
    if (i < 0) return;
    push(g, { t: 'bumper', id: e.id, x: e.x, y: e.y, speed: e.speed });
    if (!g.diamonds[i]) {
      g.diamonds[i] = true;
      push(g, { t: 'light', id: e.id, x: e.x, y: e.y, kind: 'diamond' });
      award(g, 500, e.x, e.y);
      if (g.diamonds.every(Boolean)) {
        g.diamonds = g.diamonds.map(() => false);
        g.stats.diamondsDone++;
        if (!g.multiball) startMultiball(g, e.x, e.y);
        else award(g, 5000, e.x, e.y, false);
      }
    } else award(g, 100, e.x, e.y);
  } else if (e.speed > 140) {
    push(g, { t: 'wall', speed: e.speed, x: e.x, y: e.y });
  }
}

function lostBall(g: FlipperGame): void {
  if (g.w.balls.length > 0) {
    // il reste d'autres billes (multibille) : on continue
    if (g.multiball && g.w.balls.length === 1) { g.multiball = false; push(g, { t: 'multiball', on: false }); }
    push(g, { t: 'drain', saved: false, multi: true });
    return;
  }
  if (g.saver > 0 && g.ballTime < 40) {
    // bille sauvée : elle revient dans le couloir et repart toute seule
    g.stats.saved++;
    g.saveUsed = true;
    prepareBall(g);
    g.saver = 0;
    g.autoLaunch = 0.9;
    push(g, { t: 'drain', saved: true, multi: false });
    push(g, { t: 'banner', text: 'Bille sauvée ♡', tone: 'info' });
    return;
  }
  push(g, { t: 'drain', saved: false, multi: false });
  // bonus de fin de bille
  const bonus = (g.stars.filter(Boolean).length * 500 + g.lanes.filter(Boolean).length * 300) * g.mult;
  if (bonus > 0) { g.score += bonus; push(g, { t: 'banner', text: `Bonus +${bonus}`, tone: 'info' }); }
  g.balls--;
  g.ballNo++;
  g.saveUsed = false;
  if (g.balls <= 0) { g.phase = 'over'; push(g, { t: 'over' }); return; }
  g.lanes = g.lanes.map(() => false);
  prepareBall(g);
}

/** Fait avancer la partie ; renvoie (et vide) la liste des effets à jouer. */
export function update(g: FlipperGame, dt: number): Fx[] {
  if (g.phase === 'over') { const out = g.fx; g.fx = []; return out; }
  const d = Math.min(Math.max(dt, 0), 1 / 30);
  g.time += d;
  if (g.comboT > 0) { g.comboT -= d; if (g.comboT <= 0) g.combo = 0; }
  if (g.rampT > 0) g.rampT -= d;
  if (g.secretT > 0) { g.secretT -= d; if (g.secretT <= 0) g.w.sensors.forEach((s) => { if (s.tag === 'secret') s.enabled = false; }); }
  if (g.phase === 'ready' && g.autoLaunch > 0) { g.autoLaunch -= d; if (g.autoLaunch <= 0) launch(g, 0.85); }
  if (g.phase === 'playing') {
    g.ballTime += d;
    if (g.saver > 0) g.saver -= d;
    const evs = stepWorld(g.w, d);
    for (const e of evs) {
      if (e.t === 'sensor') onSensor(g, e);
      else if (e.t === 'hit') onHit(g, e);
      else if (e.t === 'flip') push(g, { t: 'flip', side: e.side, speed: e.speed, x: e.x, y: e.y });
      else if (e.t === 'drain') lostBall(g);
      if (g.phase !== 'playing') break;
    }
    if (g.phase === 'playing') guard(g);
    checkObjectives(g);
    checkLevel(g);
  } else {
    // en attente de tir : la bille repose dans le couloir (physique figée)
    const b = g.w.balls[0];
    if (b) { b.x = PLUNGER.x; b.y = PLUNGER.y; b.vx = 0; b.vy = 0; }
  }
  const out = g.fx;
  g.fx = [];
  return out;
}

/** Garde-fous : bille retombée dans le couloir, bille immobile, partie sans fin. */
function guard(g: FlipperGame): void {
  for (const b of g.w.balls as Ball[]) {
    if (b.held > 0) continue;
    // tir trop faible : la bille est retombée au pied du couloir → on la remet « prête », sans perdre de bille
    if (inLane(b) && b.y > 596 && Math.hypot(b.vx, b.vy) < 40 && g.w.balls.length === 1 && g.ballTime > 0.5) {
      b.vx = 0; b.vy = 0; b.x = PLUNGER.x; b.y = PLUNGER.y;
      g.phase = 'ready'; g.saver = 0; g.ballTime = 0;
      return;
    }
    // bille quasi immobile ailleurs (coincée, posée sur deux obstacles) : petite secousse douce
    if (!inLane(b) && b.still > 2.2) {
      b.still = 0;
      b.vx += (b.x < MID_X ? 1 : -1) * 140; b.vy = -260;
      push(g, { t: 'nudge' });
    }
  }
  // sécurité : une bille qui ne finit jamais (boucle infinie entre obstacles) est retirée au bout de 150 s
  if (g.ballTime > 150) {
    const b = g.w.balls[0];
    if (b) b.y = g.w.drainY + 1;
  }
}

/** Récompense de fin de partie : voir rewards.ts. */
export const gameSummary = (g: FlipperGame) => ({ score: g.score, stats: g.stats, objectives: [...g.doneObj] });

/** Palier franchi : bille bonus, nouveaux bumpers plus vifs, nouvelle ambiance. */
function checkLevel(g: FlipperGame): void {
  while (g.level < MAX_LEVEL + 1 && g.score >= levelDef(g.level).goal && g.level <= MAX_LEVEL) {
    g.level++;
    const nd = g.level <= MAX_LEVEL ? levelDef(g.level) : null;
    if (g.balls < 5) g.balls++;
    g.saver = Math.max(g.saver, 6);
    if (nd) for (const a of nd.add) { const id = `bx${g.bumpers.length}`; const b = { id, ...a }; g.bumpers.push(b); g.w.colliders.push(bumperCollider(b, kickOf(g.level))); }
    for (const c of g.w.colliders) if (c.k === 'circ' && c.tag === 'bumper') c.kick = kickOf(g.level);
    push(g, { t: 'level', n: g.level, name: nd ? nd.name : 'Au-delà ♡' });
    push(g, { t: 'banner', text: `NIVEAU ${g.level} ♡`, sub: `Bille bonus !${nd ? ' · ' + nd.name : ''}`, tone: 'jackpot' });
  }
}
void LEVELS;
