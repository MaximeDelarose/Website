/**
 * Flipper ♡ — moteur physique 2D pur (aucun DOM, déterministe).
 *
 * Repère : x vers la droite, y vers le BAS (comme l'écran), unités = pixels logiques du plateau (360 × 640).
 * Pas de temps fixe très court (sous-pas de 1/300 s) : à la vitesse maximale (1 400 px/s) la bille avance de moins de 5 px par sous-pas,
 * soit moins que son rayon (8 px) : aucune traversée de mur possible. Collisions bille-segment / bille-cercle / bille-batteur (capsule
 * à rayon variable, vitesse de contact = ω × bras de levier) / bille-bille, rebond avec restitution, frottement léger, coups de pied
 * (bumpers, élastiques), vitesse plafonnée, anti-blocage.
 */

export interface Vec { x: number; y: number }

export interface Seg {
  k: 'seg';
  id: string;
  a: Vec; b: Vec;
  /** Restitution (0..1). */
  e: number;
  /** Coup de pied : vitesse de sortie minimale (px/s) le long de la normale quand la bille frappe (élastique). */
  kick?: number;
  /** Segment à sens unique : ne bloque que du côté de la normale `n` (unitaire). */
  oneWay?: Vec;
  /** Libellé pour le jeu (« sling-l », « wall »…). */
  tag: string;
}
export interface Circ {
  k: 'circ';
  id: string;
  c: Vec; r: number; e: number;
  kick?: number;
  tag: string;
}
export type Collider = Seg | Circ;

export interface Sensor { id: string; c: Vec; r: number; tag: string; /** Capteur désactivable (zone secrète). */ enabled: boolean }

export interface Flipper {
  id: 'L' | 'R';
  pivot: Vec; len: number; r0: number; r1: number;
  /** Angles (rad, repère écran) au repos et en haut. */
  rest: number; up: number;
  angle: number; omega: number;
  /** Bouton enfoncé. */
  held: boolean;
}

export interface Ball {
  id: number;
  x: number; y: number; vx: number; vy: number; r: number;
  alive: boolean;
  /** Temps (s) passé quasi immobile (anti-blocage). */
  still: number;
  /** Dernier contact (pour l'affichage). */
  inSensors: Set<string>;
  /** Bille retenue (zone secrète) : compte à rebours (s) avant éjection ; 0 = libre. */
  held: number;
}

export type PhysEvent =
  | { t: 'hit'; tag: string; id: string; speed: number; x: number; y: number; ball: number }
  | { t: 'flip'; side: 'L' | 'R'; speed: number; x: number; y: number; ball: number }
  | { t: 'sensor'; id: string; tag: string; ball: number; x: number; y: number }
  | { t: 'drain'; ball: number }
  | { t: 'eject'; id: string; ball: number }
  | { t: 'flipper'; side: 'L' | 'R'; up: boolean };

export interface World {
  colliders: Collider[];
  sensors: Sensor[];
  flippers: Flipper[];
  balls: Ball[];
  gravity: number;
  /** Vitesse maximale de la bille (px/s). */
  vmax: number;
  /** y au-delà duquel une bille est perdue. */
  drainY: number;
  time: number;
  nextBall: number;
  /** Générateur pseudo-aléatoire déterministe (mulberry32). */
  seed: number;
}

export const BALL_R = 8;
export const SUB_DT = 1 / 300;
export const MAX_FRAME_DT = 1 / 30;
/** Zone du couloir de lancement (la bille y attend le tir). */
export const LANE = { x0: 320, x1: 346, yTop: 232 };

export const rand = (w: World): number => {
  w.seed = (w.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(w.seed ^ (w.seed >>> 15), 1 | w.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function newBall(w: World, x: number, y: number, vx = 0, vy = 0): Ball {
  const b: Ball = { id: w.nextBall++, x, y, vx, vy, r: BALL_R, alive: true, still: 0, inSensors: new Set(), held: 0 };
  w.balls.push(b);
  return b;
}

export const inLane = (b: { x: number; y: number }): boolean => b.x > LANE.x0 && b.x < LANE.x1 && b.y > LANE.yTop;

/** Point du plus proche d'un segment, paramètre t borné dans [0,1]. */
function closestOnSeg(px: number, py: number, a: Vec, b: Vec): { x: number; y: number; t: number } {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l2 = dx * dx + dy * dy;
  let t = l2 > 0 ? ((px - a.x) * dx + (py - a.y) * dy) / l2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return { x: a.x + dx * t, y: a.y + dy * t, t };
}

const clampSpeed = (b: Ball, vmax: number): void => {
  const s2 = b.vx * b.vx + b.vy * b.vy;
  if (s2 > vmax * vmax) { const k = vmax / Math.sqrt(s2); b.vx *= k; b.vy *= k; }
};

/** Réponse commune : repousse la bille sur la normale `n` (depuis le point de contact) et rebondit. Renvoie la vitesse normale d'impact. */
function bounce(b: Ball, nx: number, ny: number, e: number, kick: number | undefined, cvx = 0, cvy = 0): number {
  const rvx = b.vx - cvx, rvy = b.vy - cvy;
  const vn = rvx * nx + rvy * ny;
  if (vn >= 0) return 0;
  const hit = -vn;
  // les petits chocs ne rebondissent pas (bille qui roule ou se pose sans trembler)
  const ee = hit < 40 ? 0 : e;
  b.vx -= (1 + ee) * vn * nx;
  b.vy -= (1 + ee) * vn * ny;
  // frottement tangentiel léger
  const tx = -ny, ty = nx;
  const vt = (b.vx - cvx) * tx + (b.vy - cvy) * ty;
  b.vx -= vt * 0.012 * tx; b.vy -= vt * 0.012 * ty;
  if (kick && hit > 60) {
    const out = (b.vx - cvx) * nx + (b.vy - cvy) * ny;
    if (out < kick) { b.vx += (kick - out) * nx; b.vy += (kick - out) * ny; }
  }
  return hit;
}

function flipperTip(f: Flipper): Vec { return { x: f.pivot.x + Math.cos(f.angle) * f.len, y: f.pivot.y + Math.sin(f.angle) * f.len }; }
export { flipperTip };

/** Un sous-pas de physique. */
function substep(w: World, dt: number, out: PhysEvent[]): void {
  // --- batteurs : l'angle rejoint la cible à vitesse angulaire bornée ; ω sert à la vitesse de contact
  for (const f of w.flippers) {
    const target = f.held ? f.up : f.rest;
    const speed = f.held ? 26 : 13; // rad/s
    const prev = f.angle;
    const d = target - f.angle;
    const step = Math.sign(d) * Math.min(Math.abs(d), speed * dt);
    f.angle += step;
    f.omega = (f.angle - prev) / dt;
  }

  for (const b of w.balls) {
    if (!b.alive) continue;
    if (b.held > 0) {
      b.held -= dt; b.vx = 0; b.vy = 0;
      if (b.held <= 0) {
        b.held = 0;
        const hole = w.sensors.find((s) => s.tag === 'secret');
        if (hole) { b.x = hole.c.x + 12; b.y = hole.c.y + 10; b.vx = 120 + rand(w) * 80; b.vy = 140; out.push({ t: 'eject', id: hole.id, ball: b.id }); }
      }
      continue;
    }
    b.vy += w.gravity * dt;
    b.x += b.vx * dt; b.y += b.vy * dt;

    // --- obstacles fixes
    for (const c of w.colliders) {
      if (c.k === 'seg') {
        const p = closestOnSeg(b.x, b.y, c.a, c.b);
        let dx = b.x - p.x, dy = b.y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 >= b.r * b.r) continue;
        let d = Math.sqrt(d2);
        if (c.oneWay && dx * c.oneWay.x + dy * c.oneWay.y <= 0) continue; // vient de l'autre côté : traverse
        let nx: number, ny: number;
        if (d < 1e-6) {
          // centre sur le segment : on prend la normale du segment (vers l'avant s'il est à sens unique, sinon vers la bille selon sa vitesse)
          const sx = c.b.x - c.a.x, sy = c.b.y - c.a.y, sl = Math.hypot(sx, sy) || 1;
          nx = -sy / sl; ny = sx / sl;
          if (c.oneWay) { nx = c.oneWay.x; ny = c.oneWay.y; } else if (nx * b.vx + ny * b.vy > 0) { nx = -nx; ny = -ny; }
          d = 0; dx = nx * 1e-3; dy = ny * 1e-3;
        } else { nx = dx / d; ny = dy / d; }
        b.x = p.x + nx * (b.r + 0.001); b.y = p.y + ny * (b.r + 0.001);
        const hit = bounce(b, nx, ny, c.e, c.kick);
        if (hit > 25 || (hit > 0 && c.kick)) out.push({ t: 'hit', tag: c.tag, id: c.id, speed: hit, x: p.x, y: p.y, ball: b.id });
      } else {
        const dx = b.x - c.c.x, dy = b.y - c.c.y;
        const rr = b.r + c.r;
        const d2 = dx * dx + dy * dy;
        if (d2 >= rr * rr) continue;
        const d = Math.sqrt(d2);
        const nx = d > 1e-6 ? dx / d : 0, ny = d > 1e-6 ? dy / d : -1;
        b.x = c.c.x + nx * (rr + 0.001); b.y = c.c.y + ny * (rr + 0.001);
        const hit = bounce(b, nx, ny, c.e, c.kick);
        if (hit > 25 || (hit > 0 && c.kick)) out.push({ t: 'hit', tag: c.tag, id: c.id, speed: Math.max(hit, 1), x: c.c.x + nx * c.r, y: c.c.y + ny * c.r, ball: b.id });
      }
    }

    // --- batteurs (capsule à rayon variable)
    for (const f of w.flippers) {
      const tip = flipperTip(f);
      const p = closestOnSeg(b.x, b.y, f.pivot, tip);
      const rad = f.r0 + (f.r1 - f.r0) * p.t + b.r;
      let dx = b.x - p.x, dy = b.y - p.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rad * rad) continue;
      let d = Math.sqrt(d2);
      if (d < 1e-6) { dx = 0; dy = -1; d = 1; }
      const nx = dx / d, ny = dy / d;
      // vitesse du point du batteur : ω × (point − pivot), perpendiculaire au levier
      const lx = p.x - f.pivot.x, ly = p.y - f.pivot.y;
      const cvx = -f.omega * ly, cvy = f.omega * lx;
      b.x = p.x + nx * (rad + 0.001); b.y = p.y + ny * (rad + 0.001);
      const hit = bounce(b, nx, ny, 0.32, undefined, cvx, cvy);
      if (hit > 25) out.push({ t: 'flip', side: f.id, speed: hit, x: p.x, y: p.y, ball: b.id });
    }

    clampSpeed(b, w.vmax);

    // --- immobile ? (compteur d'anti-blocage)
    const sp2 = b.vx * b.vx + b.vy * b.vy;
    b.still = sp2 < 12 * 12 ? b.still + dt : 0;

    // --- capteurs (entrée détectée une seule fois par passage)
    for (const s of w.sensors) {
      const dx = b.x - s.c.x, dy = b.y - s.c.y;
      const inside = s.enabled && dx * dx + dy * dy < (s.r + b.r * 0.5) * (s.r + b.r * 0.5);
      const was = b.inSensors.has(s.id);
      if (inside && !was) {
        b.inSensors.add(s.id);
        out.push({ t: 'sensor', id: s.id, tag: s.tag, ball: b.id, x: s.c.x, y: s.c.y });
      } else if (!inside && was && dx * dx + dy * dy > (s.r + b.r) * (s.r + b.r)) b.inSensors.delete(s.id);
    }

    if (b.y > w.drainY) { b.alive = false; out.push({ t: 'drain', ball: b.id }); }
  }

  // --- bille contre bille (multibille) : choc élastique simple
  const bs = w.balls.filter((x) => x.alive && x.held === 0);
  for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
    const a = bs[i], c = bs[j];
    const dx = c.x - a.x, dy = c.y - a.y;
    const rr = a.r + c.r;
    const d2 = dx * dx + dy * dy;
    if (d2 >= rr * rr || d2 === 0) continue;
    const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
    const push = (rr - d) / 2;
    a.x -= nx * push; a.y -= ny * push; c.x += nx * push; c.y += ny * push;
    const vn = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
    if (vn < 0) { a.vx += vn * nx; a.vy += vn * ny; c.vx -= vn * nx; c.vy -= vn * ny; }
  }
}

/** Avance la physique de `dt` secondes (découpé en sous-pas fixes). Renvoie les événements survenus. */
export function stepWorld(w: World, dt: number): PhysEvent[] {
  const out: PhysEvent[] = [];
  const total = Math.min(Math.max(dt, 0), MAX_FRAME_DT);
  const n = Math.max(1, Math.ceil(total / SUB_DT));
  const h = total / n;
  for (let i = 0; i < n; i++) { substep(w, h, out); w.time += h; }
  // nettoyage des billes perdues (la fonction appelante a lu l'événement « drain »)
  w.balls = w.balls.filter((b) => b.alive);
  for (const b of w.balls) {
    if (!Number.isFinite(b.x) || !Number.isFinite(b.y) || !Number.isFinite(b.vx) || !Number.isFinite(b.vy)) { b.alive = false; out.push({ t: 'drain', ball: b.id }); }
  }
  w.balls = w.balls.filter((b) => b.alive);
  return out;
}

/** Bouton d'un batteur : appuyé / relâché. Renvoie vrai si l'état a changé. */
export function setFlipper(w: World, side: 'L' | 'R', held: boolean): boolean {
  const f = w.flippers.find((x) => x.id === side);
  if (!f || f.held === held) return false;
  f.held = held;
  return true;
}
