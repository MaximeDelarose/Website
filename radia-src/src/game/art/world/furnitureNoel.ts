/**
 * Collection d'hiver de Mon Monde (Noël) : sapin, cheminée décorée, pile de cadeaux, guirlande de lumières, couronne, boule à neige,
 * tapis de fête. Même style que furnitureViews.ts (contours chocolat, reflet en haut à gauche, palette RADIA pastel).
 * `drawNoel` retourne false si l'identifiant n'en fait pas partie.
 */
import { PAL, OUTLINE, ellipse, fillShaded, gloss, glow, groundShadow, heartPath, roundRect, sparkle, starPath } from '../kit';

type C = CanvasRenderingContext2D;
export const NOEL_FURNITURE_IDS = ['xmas-tree', 'xmas-fireplace', 'gift-pile', 'xmas-lights', 'xmas-wreath', 'snow-globe', 'rug-noel'] as const;
export type NoelFurnitureId = (typeof NOEL_FURNITURE_IDS)[number];

const GREEN = '#5FAE86', GREEN_D = '#3E8A67', SNOW = '#FFFFFF';
const BULB = ['#FF7FA6', '#FFD479', '#9AD8FF', '#C3A8FF', '#8FE3B8'];

function mk(c: C, w: number, h: number) {
  const LW = Math.max(1.3, (w + h) * 0.012);
  const rr = (x: number, y: number, ww: number, hh: number, r: number, col: string, lw = LW) => { if (ww <= 0 || hh <= 0) return; roundRect(c, x, y, ww, hh, Math.max(0, Math.min(r, ww / 2, hh / 2))); fillShaded(c, col, { x, y, w: ww, h: hh }, lw); };
  const el = (cx: number, cy: number, rx: number, ry: number, col: string, lw = LW) => { ellipse(c, cx, cy, rx, ry); fillShaded(c, col, { x: cx - rx, y: cy - ry, w: rx * 2, h: ry * 2 }, lw); };
  const poly = (pts: number[][], col: string, lw = LW) => {
    c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    fillShaded(c, col, { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }, lw);
  };
  const star = (cx: number, cy: number, r: number, col: string) => { starPath(c, cx, cy, r, r * 0.46, 5); fillShaded(c, col, { x: cx - r, y: cy - r, w: r * 2, h: r * 2 }, LW * 0.7); };
  const heart = (cx: number, cy: number, s: number, col: string) => { heartPath(c, cx, cy, s); fillShaded(c, col, { x: cx - s / 2, y: cy - s / 2, w: s, h: s }, Math.max(0.8, LW * 0.6)); };
  const bow = (cx: number, cy: number, s: number, col: string) => {
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(cx, cy); c.bezierCurveTo(cx + d * s, cy - s * 1.1, cx + d * s * 1.5, cy + s * 0.2, cx, cy); fillShaded(c, col, { x: cx - s * 1.5, y: cy - s, w: s * 3, h: s * 1.2 }, LW * 0.6); }
    el(cx, cy, s * 0.28, s * 0.28, col, LW * 0.6);
  };
  return { LW, rr, el, poly, star, heart, bow };
}

function tree(c: C, w: number, h: number): void {
  const k = mk(c, w, h);
  groundShadow(c, w / 2, h * 0.95, w * 0.4, h * 0.03, 0.26);
  glow(c, w / 2, h * 0.5, w * 0.62, '#FFD98A', 0.22);
  k.rr(w * 0.44, h * 0.8, w * 0.12, h * 0.14, 2, '#A07252');
  const tiers: [number, number, number][] = [[0.1, 0.33, 0.43], [0.2, 0.5, 0.6], [0.3, 0.68, 0.82]];
  tiers.forEach(([top, hw, bot], i) => {
    k.poly([[w * 0.5, h * top], [w * (0.5 + hw / 1.0 * 0.62), h * bot], [w * 0.5, h * (bot + 0.04)], [w * (0.5 - hw / 1.0 * 0.62), h * bot]], i % 2 ? GREEN_D : GREEN);
  });
  // neige sur les branches
  c.fillStyle = SNOW; c.globalAlpha = 0.92;
  for (const [top, hw, bot] of tiers) {
    c.beginPath(); c.moveTo(w * 0.5, h * top + 1);
    c.lineTo(w * (0.5 + hw * 0.34), h * (top + (bot - top) * 0.5)); c.quadraticCurveTo(w * 0.5, h * (top + (bot - top) * 0.62), w * (0.5 - hw * 0.34), h * (top + (bot - top) * 0.5)); c.closePath(); c.fill();
  }
  c.globalAlpha = 1;
  // guirlande dorée + boules
  const orn: [number, number, string][] = [[0.42, 0.34, '#FF7FA6'], [0.58, 0.28, '#FFD479'], [0.36, 0.5, '#9AD8FF'], [0.6, 0.47, '#FF7FA6'], [0.48, 0.58, '#FFD479'], [0.3, 0.72, '#C3A8FF'], [0.68, 0.7, '#FF7FA6'], [0.5, 0.76, '#9AD8FF'], [0.4, 0.4, '#C3A8FF']];
  for (const [x, y, col] of orn) { glow(c, w * x, h * y, w * 0.08, col, 0.35); k.el(w * x, h * y, w * 0.032, w * 0.032, col, k.LW * 0.6); }
  c.beginPath(); c.moveTo(w * 0.32, h * 0.62); c.quadraticCurveTo(w * 0.5, h * 0.7, w * 0.7, h * 0.58); c.lineWidth = k.LW * 0.9; c.strokeStyle = '#E6B652'; c.stroke();
  glow(c, w * 0.5, h * 0.08, w * 0.2, '#FFF1A8', 0.85);
  k.star(w * 0.5, h * 0.09, w * 0.09, '#FFD36B');
  // cadeaux au pied
  k.rr(w * 0.18, h * 0.86, w * 0.18, h * 0.09, 2, '#FFB3CB'); k.rr(w * 0.24, h * 0.86, w * 0.04, h * 0.09, 0, '#FFF1B0', k.LW * 0.5);
  k.rr(w * 0.62, h * 0.87, w * 0.2, h * 0.08, 2, '#CDBDF4'); k.rr(w * 0.7, h * 0.87, w * 0.04, h * 0.08, 0, '#FFFFFF', k.LW * 0.5);
}

function fireplace(c: C, w: number, h: number, col: string): void {
  const k = mk(c, w, h);
  groundShadow(c, w / 2, h * 0.96, w * 0.46, h * 0.035, 0.24);
  // guirlande de sapin sur le manteau
  k.rr(w * 0.06, h * 0.22, w * 0.88, h * 0.1, 3, '#F4E6D2');
  k.rr(w * 0.1, h * 0.32, w * 0.8, h * 0.62, 4, col);
  k.rr(w * 0.24, h * 0.44, w * 0.52, h * 0.5, 4, '#3A2A33');
  glow(c, w * 0.5, h * 0.8, w * 0.34, '#FFB347', 0.7);
  for (const [dx, hh, col2] of [[-0.09, 0.2, '#FF8A3D'], [0.0, 0.28, '#FFB347'], [0.09, 0.18, '#FF6A3D']] as const) {
    c.beginPath(); c.moveTo(w * (0.5 + dx - 0.07), h * 0.93); c.quadraticCurveTo(w * (0.5 + dx - 0.05), h * (0.93 - hh * 0.6), w * (0.5 + dx), h * (0.93 - hh)); c.quadraticCurveTo(w * (0.5 + dx + 0.05), h * (0.93 - hh * 0.6), w * (0.5 + dx + 0.07), h * 0.93); c.closePath(); c.fillStyle = col2; c.fill();
  }
  k.el(w * 0.5, h * 0.93, w * 0.14, h * 0.025, '#7A5438', k.LW * 0.6);
  // briques
  c.strokeStyle = 'rgba(88,67,63,0.25)'; c.lineWidth = 1;
  for (let r = 0; r < 4; r++) { const y = h * (0.35 + r * 0.14); c.beginPath(); c.moveTo(w * 0.1, y); c.lineTo(w * 0.24, y); c.moveTo(w * 0.76, y); c.lineTo(w * 0.9, y); c.stroke(); }
  // guirlande + boules
  c.beginPath(); c.moveTo(w * 0.06, h * 0.2); c.quadraticCurveTo(w * 0.3, h * 0.3, w * 0.5, h * 0.2); c.quadraticCurveTo(w * 0.7, h * 0.3, w * 0.94, h * 0.2); c.lineWidth = k.LW * 2.6; c.strokeStyle = OUTLINE; c.stroke(); c.lineWidth = k.LW * 1.5; c.strokeStyle = GREEN; c.stroke();
  for (const [x, col2] of [[0.2, '#FF7FA6'], [0.36, '#FFD479'], [0.64, '#9AD8FF'], [0.8, '#FF7FA6']] as const) k.el(w * x, h * (x < 0.5 ? 0.255 - (0.5 - x) * 0.04 : 0.255 - (x - 0.5) * 0.04), w * 0.022, w * 0.022, col2, k.LW * 0.5);
  // chaussettes
  for (const [x, col2] of [[0.22, '#E8484F'], [0.78, '#FFFFFF']] as const) {
    k.rr(w * (x - 0.04), h * 0.32, w * 0.08, h * 0.12, 3, col2, k.LW * 0.7);
    k.rr(w * (x - 0.05), h * 0.31, w * 0.1, h * 0.035, 2, x < 0.5 ? '#FFFFFF' : '#E8484F', k.LW * 0.6);
  }
  k.star(w * 0.5, h * 0.12, w * 0.05, '#FFD36B');
  glow(c, w * 0.5, h * 0.12, w * 0.1, '#FFF1A8', 0.6);
}

function giftPile(c: C, w: number, h: number): void {
  const k = mk(c, w, h);
  groundShadow(c, w / 2, h * 0.93, w * 0.44, h * 0.045, 0.26);
  const box = (x: number, y: number, bw: number, bh: number, col: string, rib: string) => {
    k.rr(w * x, h * y, w * bw, h * bh, 3, col);
    k.rr(w * (x + bw / 2 - 0.03), h * y, w * 0.06, h * bh, 0, rib, k.LW * 0.5);
    k.rr(w * x, h * (y + bh / 2 - 0.03), w * bw, h * 0.06, 0, rib, k.LW * 0.5);
    k.bow(w * (x + bw / 2), h * y, w * 0.08, rib);
  };
  box(0.08, 0.5, 0.46, 0.4, '#FFB3CB', '#FFF1B0');
  box(0.5, 0.6, 0.38, 0.3, '#CDBDF4', '#FFFFFF');
  box(0.24, 0.2, 0.34, 0.3, '#FFE29A', '#FF8DB8');
  sparkle(c, w * 0.8, h * 0.28, w * 0.07, '#FFFFFF', 0.9);
  sparkle(c, w * 0.12, h * 0.34, w * 0.05, '#FFF1B0', 0.9);
}

function lights(c: C, w: number, h: number): void {
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w * 0.5, h * 0.95, w, 0); c.lineWidth = Math.max(1.3, h * 0.03); c.strokeStyle = '#3E8A67'; c.stroke();
  const n = 11;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n; const x = w * t; const y = 1.9 * h * t * (1 - t);
    const col = BULB[i % BULB.length];
    glow(c, x, y + h * 0.12, h * 0.3, col, 0.55);
    ellipse(c, x, y + h * 0.12, h * 0.055, h * 0.08); fillShaded(c, col, { x: x - h * 0.055, y: y + h * 0.04, w: h * 0.11, h: h * 0.16 }, 1);
  }
}

function wreath(c: C, w: number, h: number): void {
  const k = mk(c, w, h);
  const cx = w / 2, cy = h * 0.5, r = Math.min(w, h) * 0.38;
  groundShadow(c, cx, h * 0.97, r * 0.9, h * 0.03, 0.14);
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.lineWidth = r * 0.62; c.strokeStyle = OUTLINE; c.stroke();
  c.lineWidth = r * 0.5; c.strokeStyle = GREEN; c.stroke();
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; k.el(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.17, r * 0.1, i % 2 ? GREEN_D : '#7BC194', k.LW * 0.4); }
  for (const [a, col] of [[0.4, '#E8484F'], [1.2, '#FF7FA6'], [2.6, '#FFD479'], [3.5, '#E8484F'], [4.4, '#C3A8FF'], [5.4, '#FF7FA6']] as const) k.el(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.09, r * 0.09, col, k.LW * 0.5);
  k.bow(cx, cy + r * 0.92, r * 0.34, '#E8558F');
  sparkle(c, cx - r * 0.7, cy - r * 0.7, r * 0.2, '#FFF1B0', 0.9);
}

function snowGlobe(c: C, w: number, h: number): void {
  const k = mk(c, w, h);
  groundShadow(c, w / 2, h * 0.94, w * 0.36, h * 0.04, 0.22);
  k.rr(w * 0.2, h * 0.72, w * 0.6, h * 0.2, 4, '#B9A5E8');
  k.heart(w * 0.5, h * 0.82, h * 0.1, '#FFD479');
  const cx = w / 2, cy = h * 0.42, r = Math.min(w, h) * 0.34;
  const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.5, '#DCEBFA'); g.addColorStop(1, '#BAD3EE');
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = g; c.fill(); c.lineWidth = k.LW; c.strokeStyle = OUTLINE; c.stroke();
  c.save(); c.beginPath(); c.arc(cx, cy, r - 1, 0, Math.PI * 2); c.clip();
  k.rr(cx - r * 0.5, cy + r * 0.32, r, r * 0.4, 4, SNOW, k.LW * 0.6);
  k.poly([[cx, cy - r * 0.45], [cx + r * 0.26, cy + r * 0.34], [cx - r * 0.26, cy + r * 0.34]], GREEN, k.LW * 0.6);
  k.star(cx, cy - r * 0.5, r * 0.12, '#FFD36B');
  for (const [dx, dy] of [[-0.5, -0.2], [0.45, -0.35], [0.1, 0.1], [-0.2, -0.55], [0.55, 0.05], [-0.4, 0.2]] as const) { c.fillStyle = '#fff'; c.beginPath(); c.arc(cx + dx * r, cy + dy * r, r * 0.05, 0, 7); c.fill(); }
  c.restore();
  gloss(c, cx - r * 0.4, cy - r * 0.5, r * 0.22, r * 0.1, 0.8);
}

function rugNoel(c: C, w: number, h: number, col: string): void {
  groundShadow(c, w / 2, h * 0.64, w * 0.46, h * 0.1, 0.18);
  const cx = w / 2, cy = h * 0.5;
  const rx = w * 0.46, ry = h * 0.4;
  ellipse(c, cx, cy, rx, ry); fillShaded(c, '#C9404A', { x: cx - rx, y: cy - ry, w: rx * 2, h: ry * 2 }, Math.max(1.4, (w + h) * 0.01));
  ellipse(c, cx, cy, rx * 0.84, ry * 0.82); fillShaded(c, '#FFF6EA', { x: cx - rx * 0.84, y: cy - ry * 0.82, w: rx * 1.68, h: ry * 1.64 }, 1.2);
  ellipse(c, cx, cy, rx * 0.66, ry * 0.64); fillShaded(c, col === '#FFF1DE' ? '#E6575F' : '#E6575F', { x: cx - rx * 0.66, y: cy - ry * 0.64, w: rx * 1.32, h: ry * 1.28 }, 1.2);
  // flocon
  c.strokeStyle = '#fff'; c.lineWidth = Math.max(1.6, w * 0.012); c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const x1 = cx + Math.cos(a) * rx * 0.5, y1 = cy + Math.sin(a) * ry * 0.5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(x1, y1); c.stroke(); const mx = cx + Math.cos(a) * rx * 0.32, my = cy + Math.sin(a) * ry * 0.32; for (const d of [-0.6, 0.6]) { c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a + d) * rx * 0.14, my + Math.sin(a + d) * ry * 0.14); c.stroke(); } }
  sparkle(c, cx + rx * 0.55, cy - ry * 0.45, w * 0.05, '#FFF1B0', 0.9);
}

export function drawNoel(c: C, id: string, w: number, h: number, col: string): boolean {
  switch (id) {
    case 'xmas-tree': tree(c, w, h); return true;
    case 'xmas-fireplace': fireplace(c, w, h, col); return true;
    case 'gift-pile': giftPile(c, w, h); return true;
    case 'xmas-lights': lights(c, w, h); return true;
    case 'xmas-wreath': wreath(c, w, h); return true;
    case 'snow-globe': snowGlobe(c, w, h); return true;
    case 'rug-noel': rugNoel(c, w, h, col); return true;
    default: return false;
  }
}
void PAL;
