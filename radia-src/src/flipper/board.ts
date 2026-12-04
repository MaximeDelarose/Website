/** Plateau du Flipper ♡ : géométrie (murs, élastiques, bumpers, batteurs, capteurs). Tout le dessin et la logique partent de ces données. */
import type { Circ, Collider, Flipper, Seg, Sensor, Vec, World } from './physics';
import { BALL_R } from './physics';

export const BW = 360;
export const BH = 640;
export const ARC = { cx: 180, cy: 200, r: 166 };
export const MID_X = 166; // axe de symétrie des deux moitiés de jeu (x ↔ 332 − x)
export const mirX = (x: number): number => 2 * MID_X - x;

export const BUMPERS: { id: string; x: number; y: number; r: number }[] = [
  { id: 'b1', x: 112, y: 196, r: 20 },
  { id: 'b2', x: 220, y: 196, r: 20 },
  { id: 'b3', x: 166, y: 268, r: 20 },
];
export const STARS: { id: string; x: number; y: number }[] = [88, 127, 166, 205, 244].map((x, i) => ({ id: `star${i}`, x, y: 94 }));
export const LANES: { id: string; x: number; y: number }[] = [
  { id: 'lane0', x: 28, y: 470 }, { id: 'lane1', x: 54, y: 462 }, { id: 'lane2', x: mirX(54), y: 462 }, { id: 'lane3', x: mirX(28), y: 470 },
];
export const DIAMONDS: { id: string; x: number; y: number }[] = [{ id: 'dia0', x: 307, y: 318 }, { id: 'dia1', x: 307, y: 348 }, { id: 'dia2', x: 307, y: 378 }];
export const RAMP = { entry: { x: 34, y: 352 }, exit: { x: 34, y: 150 }, secret: { x: 30, y: 236 } };
export const PLUNGER = { x: 333, y: 620 };

const seg = (id: string, ax: number, ay: number, bx: number, by: number, e = 0.45, tag = 'wall', extra: Partial<Seg> = {}): Seg => ({ k: 'seg', id, a: { x: ax, y: ay }, b: { x: bx, y: by }, e, tag, ...extra });
const circ = (id: string, x: number, y: number, r: number, e: number, tag: string, kick?: number): Circ => ({ k: 'circ', id, c: { x, y }, r, e, tag, kick });

/** Polyligne de l'arc supérieur (de gauche à droite). */
export const bumperCollider = (b: { id: string; x: number; y: number; r: number }, kick = 560): Circ => circ(b.id, b.x, b.y, b.r, 0.6, 'bumper', kick);

export function arcPoints(n = 36): Vec[] {
  const pts: Vec[] = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (i / n) * Math.PI;
    pts.push({ x: ARC.cx + ARC.r * Math.cos(a), y: ARC.cy - ARC.r * Math.sin(a) });
  }
  return pts;
}

export function buildColliders(): Collider[] {
  const cs: Collider[] = [];
  const arc = arcPoints();
  for (let i = 0; i < arc.length - 1; i++) cs.push(seg(`arc${i}`, arc[i].x, arc[i].y, arc[i + 1].x, arc[i + 1].y, 0.4));
  cs.push(seg('wallL', 14, 200, 14, 600));
  cs.push(seg('wallR', 346, 200, 346, 640));
  cs.push(seg('laneFloor', 318, 640, 346, 640, 0.1));
  cs.push(seg('divider', 318, 258, 318, 600));
  cs.push(circ('dividerTop', 318, 258, 3, 0.4, 'wall'));
  // porte à sens unique en haut du couloir : la bille monte, ne redescend jamais dans le couloir
  const fl = Math.hypot(30, 32);
  cs.push(seg('flap', 344, 214, 312, 244, 0.2, 'flap', { oneWay: { x: -30 / fl, y: -32 / fl } }));
  const side = (m: 1 | -1): void => {
    const X = (x: number): number => (m === 1 ? x : mirX(x));
    const s = m === 1 ? 'l' : 'r';
    // couloir de sortie (outlane) et couloir de retour (inlane) vers le batteur
    cs.push(seg(`post-${s}`, X(42), 452, X(42), 510, 0.4));
    cs.push(circ(`postTop-${s}`, X(42), 452, 3.5, 0.5, 'post'));
    cs.push(seg(`guide-${s}`, X(42), 510, X(97), 557.5, 0.3));
    // élastique (sling) : face active = diagonale
    cs.push(seg(`slingBack-${s}`, X(66), 420, X(66), 490, 0.3, 'wall'));
    cs.push(seg(`slingBase-${s}`, X(66), 490, X(100), 492, 0.3, 'wall'));
    cs.push(seg(`sling-${s}`, X(66), 420, X(100), 492, 0.5, 'sling', { kick: 540 }));
    cs.push(circ(`slingTip-${s}`, X(66), 420, 3, 0.5, 'post'));
    cs.push(circ(`slingBot-${s}`, X(100), 492, 3, 0.5, 'post'));
  };
  side(1); side(-1);
  // rampe dorée (gauche) : rail intérieur + évasement d'entrée
  cs.push(seg('ramp-rail', 50, 330, 50, 120, 0.35, 'ramp'));
  cs.push(seg('ramp-mouth', 50, 330, 76, 376, 0.35, 'ramp'));
  cs.push(circ('ramp-top', 50, 120, 3, 0.4, 'post'));
  for (const b of BUMPERS) cs.push(circ(b.id, b.x, b.y, b.r, 0.6, 'bumper', 560));
  for (const d of DIAMONDS) cs.push(circ(d.id, d.x, d.y, 7, 0.6, 'diamond'));
  return cs;
}

export function buildSensors(): Sensor[] {
  const s: Sensor[] = [];
  for (const st of STARS) s.push({ id: st.id, c: { x: st.x, y: st.y }, r: 11, tag: 'star', enabled: true });
  for (const l of LANES) s.push({ id: l.id, c: { x: l.x, y: l.y }, r: 9, tag: 'lane', enabled: true });
  s.push({ id: 'ramp-entry', c: { ...RAMP.entry }, r: 12, tag: 'ramp-entry', enabled: true });
  s.push({ id: 'ramp-exit', c: { ...RAMP.exit }, r: 12, tag: 'ramp-exit', enabled: true });
  s.push({ id: 'secret', c: { ...RAMP.secret }, r: 9, tag: 'secret', enabled: false });
  return s;
}

export function buildFlippers(): Flipper[] {
  const REST = 0.55, UP = -0.52; // écart entre les bouts au repos ≈ 27 px (> 1,5 bille) : la bille ne reste jamais coincée entre les batteurs
  return [
    { id: 'L', pivot: { x: 96, y: 566 }, len: 60, r0: 8, r1: 5.5, rest: REST, up: UP, angle: REST, omega: 0, held: false },
    { id: 'R', pivot: { x: mirX(96), y: 566 }, len: 60, r0: 8, r1: 5.5, rest: Math.PI - REST, up: Math.PI - UP, angle: Math.PI - REST, omega: 0, held: false },
  ];
}

export function newWorld(seed = 1): World {
  return { colliders: buildColliders(), sensors: buildSensors(), flippers: buildFlippers(), balls: [], gravity: 1150, vmax: 1400, drainY: 668, time: 0, nextBall: 1, seed };
}

export { BALL_R };
