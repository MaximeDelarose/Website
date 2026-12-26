/**
 * Flipper ♡ — rendu Canvas 2D. Le décor fixe (plateau, rails néon, élastiques, rampe…) est dessiné UNE fois dans un calque ; chaque image
 * ne redessine que le vivant : bumpers, étoiles, couloirs, batteurs, billes, étincelles, scores flottants. Les halos sont des sprites
 * pré-rendus (aucun `shadowBlur` en boucle) pour rester fluide sur iPhone. Les effets restent en périphérie de la bille : ils ne la cachent jamais.
 */
import { themeOf, type Theme } from './levels';
import { ARC, DIAMONDS, LANES, MID_X, PLUNGER, RAMP, STARS, arcPoints, mirX } from './board';
import { flipperTip } from './physics';
import type { Seg } from './physics';
import type { FlipperGame } from './game';

const BW = 360, BH = 640;
const PINK2 = '#ffc2dc', GOLD = '#ffd877', CREAM = '#fff4d8';

type Cv = HTMLCanvasElement;
const mk = (w: number, h: number): Cv => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); return c; };

export interface Spark { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; kind: 0 | 1 | 2; hue: number; g: number }
export interface Pop { x: number; y: number; text: string; life: number; max: number; big: boolean; color: string }
export interface Visual {
  sparks: Spark[];
  pops: Pop[];
  /** Éclat des éléments (0..1, décroît seul). */
  bumper: Record<string, number>;
  sling: Record<string, number>;
  lit: Record<string, number>;
  /** Intensité du halo de combo (0..1). */
  glow: number;
  /** Traînées des billes. */
  trail: Map<number, { x: number; y: number }[]>;
  /** Charge du plongeur (0..1). */
  charge: number;
  /** Éclair doux du plateau (jackpot). */
  flash: number;
  /** Vue légèrement secouée (en pixels logiques) */
  jx: number; jy: number;
  t: number;
}

export const newVisual = (): Visual => ({ sparks: [], pops: [], bumper: {}, sling: {}, lit: {}, glow: 0, trail: new Map(), charge: 0, flash: 0, jx: 0, jy: 0, t: 0 });

/* ---------- sprites ---------- */
interface Sprites { glow: Cv; glowGold: Cv; glowPink: Cv; spark: Cv; heart: Cv; star: Cv; ball: Cv; bumper: Cv; static: Cv; rails: Cv; k: number }

function starPath(c: CanvasRenderingContext2D, x: number, y: number, R: number, r: number): void {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rad = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  c.closePath();
}
function heartPath(c: CanvasRenderingContext2D, x: number, y: number, s: number): void {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.9, y - s * 1.1, x, y - s * 0.4);
  c.bezierCurveTo(x + s * 0.9, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
  c.closePath();
}
function diamondPath(c: CanvasRenderingContext2D, x: number, y: number, s: number): void {
  c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * 0.85, y); c.lineTo(x, y + s); c.lineTo(x - s * 0.85, y); c.closePath();
}

function radial(size: number, stops: [number, string][]): Cv {
  const c = mk(size, size); const x = c.getContext('2d')!; const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) g.addColorStop(o, col);
  x.fillStyle = g; x.fillRect(0, 0, size, size); return c;
}

function buildSprites(k: number): Sprites {
  const glow = radial(64, [[0, 'rgba(255,255,255,.95)'], [0.25, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
  const glowGold = radial(64, [[0, 'rgba(255,230,150,.95)'], [0.3, 'rgba(255,200,90,.45)'], [1, 'rgba(255,190,80,0)']]);
  const glowPink = radial(64, [[0, 'rgba(255,170,215,.95)'], [0.3, 'rgba(255,120,190,.45)'], [1, 'rgba(255,110,180,0)']]);
  const spark = mk(16, 16); { const c = spark.getContext('2d')!; const g = c.createRadialGradient(8, 8, 0, 8, 8, 8); g.addColorStop(0, '#fff'); g.addColorStop(0.4, 'rgba(255,240,200,.8)'); g.addColorStop(1, 'rgba(255,220,160,0)'); c.fillStyle = g; c.fillRect(0, 0, 16, 16); }
  const heart = mk(24, 24); { const c = heart.getContext('2d')!; heartPath(c, 12, 10, 6.5); c.fillStyle = '#ff7eb6'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#fff'; c.stroke(); }
  const star = mk(24, 24); { const c = star.getContext('2d')!; starPath(c, 12, 12.5, 10, 4.4); c.fillStyle = GOLD; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke(); }
  // bille : perle argentée-rose
  const bs = Math.ceil(24 * k); const ball = mk(bs, bs); {
    const c = ball.getContext('2d')!; const r = bs / 2 - 1;
    const g = c.createRadialGradient(bs * 0.38, bs * 0.34, 0, bs / 2, bs / 2, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#f6e9ff'); g.addColorStop(0.75, '#c9b4f2'); g.addColorStop(1, '#8e78c8');
    c.beginPath(); c.arc(bs / 2, bs / 2, r, 0, Math.PI * 2); c.fillStyle = g; c.fill();
    c.lineWidth = Math.max(1, k * 0.7); c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke();
  }
  // bumper : bouton rose brillant, anneau doré, cœur
  const R = 20; const ps = Math.ceil((R * 2 + 14) * k); const bump = mk(ps, ps); {
    const c = bump.getContext('2d')!; c.scale(k, k); const m = (R * 2 + 14) / 2;
    const ring = c.createLinearGradient(0, m - R, 0, m + R); ring.addColorStop(0, '#fff2c0'); ring.addColorStop(0.5, GOLD); ring.addColorStop(1, '#d99a3c');
    c.beginPath(); c.arc(m, m, R + 2.5, 0, Math.PI * 2); c.fillStyle = ring; c.fill();
    const body = c.createRadialGradient(m - R * 0.3, m - R * 0.35, 1, m, m, R);
    body.addColorStop(0, '#ffe3f0'); body.addColorStop(0.35, '#ff8fc0'); body.addColorStop(1, '#d4488f');
    c.beginPath(); c.arc(m, m, R - 1, 0, Math.PI * 2); c.fillStyle = body; c.fill();
    heartPath(c, m, m - 1, R * 0.34); c.fillStyle = 'rgba(255,255,255,.92)'; c.fill();
    c.beginPath(); c.ellipse(m - R * 0.32, m - R * 0.52, R * 0.3, R * 0.14, -0.6, 0, Math.PI * 2); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill();
  }
  return { glow, glowGold, glowPink, spark, heart, star, ball, bumper: bump, static: mk(2, 2), rails: mk(2, 2), k };
}

/* ---------- décor fixe ---------- */
function railPath(c: CanvasRenderingContext2D, g: FlipperGame): void {
  const arc = arcPoints();
  c.beginPath();
  c.moveTo(14, 600); c.lineTo(14, 200);
  for (const p of arc) c.lineTo(p.x, p.y);
  c.lineTo(346, 200); c.lineTo(346, 640);
  void g;
}

function buildStatic(k: number, g: FlipperGame, sp: Sprites, th: Theme): { base: Cv; rails: Cv } {
  const base = mk(BW * k, BH * k); const c = base.getContext('2d')!; c.scale(k, k);
  // vide autour du plateau
  // (le vide autour reste transparent : le dégradé de l'écran apparaît)
  c.fillStyle = 'rgba(16,9,40,.35)'; c.fillRect(0, 0, BW, BH);
  // surface de jeu
  c.save(); railPath(c, g); c.lineTo(318, 640); c.lineTo(14, 640); c.closePath(); c.clip();
  const pf = c.createRadialGradient(MID_X, 230, 20, MID_X, 330, 420);
  pf.addColorStop(0, th.pfA); pf.addColorStop(0.5, th.pfB); pf.addColorStop(1, th.pfC);
  c.fillStyle = pf; c.fillRect(0, 0, BW, BH);
  // petites étoiles et cœurs tamisés
  let s = 7;
  const rnd = (): number => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 70; i++) { const x = 20 + rnd() * 300, y = 40 + rnd() * 560; c.globalAlpha = 0.18 + rnd() * 0.3; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 0.6 + rnd() * 1.1, 0, Math.PI * 2); c.fill(); }
  for (let i = 0; i < 9; i++) { const x = 40 + rnd() * 250, y = 110 + rnd() * 400; c.globalAlpha = 0.07 + rnd() * 0.05; heartPath(c, x, y, 7 + rnd() * 6); c.fillStyle = PINK2; c.fill(); }
  c.globalAlpha = 1;
  // gros cœur en filigrane au centre
  c.globalAlpha = 0.07; heartPath(c, MID_X, 396, 60); c.fillStyle = '#ffd1e6'; c.fill(); c.globalAlpha = 1;
  // couloirs de départ de la rampe : bande dorée
  c.restore();
  // couloir de lancement
  const lg = c.createLinearGradient(318, 0, 346, 0); lg.addColorStop(0, '#20153f'); lg.addColorStop(1, '#2d1f58');
  c.fillStyle = lg; c.fillRect(318, 232, 28, 408);
  // rampe dorée (dessous : traînée)
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = 'rgba(255,216,119,.12)'; c.lineWidth = 24; c.beginPath(); c.moveTo(34, 352); c.lineTo(34, 130); c.stroke();
  c.restore();

  // rails néon (éclat doux + trait fin)
  const rails = mk(BW * k, BH * k); const rc = rails.getContext('2d')!; rc.scale(k, k);
  const drawSegs = (x: CanvasRenderingContext2D, pass: 'glow' | 'line'): void => {
    x.lineCap = 'round'; x.lineJoin = 'round';
    for (const col of g.w.colliders) {
      if (col.k === 'seg') {
        const sg = col as Seg;
        if (sg.id === 'flap') continue;
        const gold = sg.tag === 'ramp';
        const rub = sg.tag === 'sling';
        const col2 = rub ? '#ffb1d3' : gold ? GOLD : sg.id.startsWith('guide') || sg.id.startsWith('post') ? '#c4a8ff' : th.rail;
        x.strokeStyle = col2;
        x.lineWidth = pass === 'glow' ? (rub ? 9 : 8) : rub ? 3.4 : 2.2;
        x.globalAlpha = pass === 'glow' ? 0.22 : 1;
        x.beginPath(); x.moveTo(sg.a.x, sg.a.y); x.lineTo(sg.b.x, sg.b.y); x.stroke();
      } else if (col.tag === 'post') {
        x.globalAlpha = 1; x.fillStyle = GOLD; x.beginPath(); x.arc(col.c.x, col.c.y, pass === 'glow' ? col.r + 3 : col.r, 0, Math.PI * 2); if (pass === 'glow') x.globalAlpha = 0.3; x.fill();
      }
    }
    x.globalAlpha = 1;
  };
  drawSegs(rc, 'glow'); drawSegs(rc, 'line');
  c.drawImage(rails, 0, 0, BW, BH);
  // porte à sens unique
  c.strokeStyle = GOLD; c.lineWidth = 2; c.lineCap = 'round'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(344, 214); c.lineTo(312, 244); c.stroke(); c.setLineDash([]);
  // sillons de la rampe : chevrons
  c.strokeStyle = 'rgba(255,216,119,.35)'; c.lineWidth = 1.5;
  for (let y = 330; y > 140; y -= 26) { c.beginPath(); c.moveTo(28, y + 5); c.lineTo(34, y - 2); c.lineTo(40, y + 5); c.stroke(); }
  // emplacements des cibles (fantômes)
  c.globalAlpha = 0.35;
  for (const st of STARS) { starPath(c, st.x, st.y, 9.5, 4.2); c.fillStyle = '#d7c8ff'; c.fill(); }
  for (const l of LANES) { heartPath(c, l.x, l.y, 6); c.fillStyle = '#e6d5ff'; c.fill(); }
  for (const d of DIAMONDS) { diamondPath(c, d.x, d.y, 8); c.fillStyle = '#c6e6ff'; c.fill(); }
  c.globalAlpha = 1;
  // ♡ de la zone secrète (trou)
  c.beginPath(); c.arc(RAMP.secret.x, RAMP.secret.y, 11, 0, Math.PI * 2); c.fillStyle = 'rgba(14,8,34,.8)'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(190,160,255,.6)'; c.stroke();
  // vide sous les batteurs
  const bot = c.createLinearGradient(0, 600, 0, 640); bot.addColorStop(0, 'rgba(10,6,28,0)'); bot.addColorStop(1, 'rgba(10,6,28,.85)');
  c.fillStyle = bot; c.fillRect(60, 596, 212, 44);
  void sp;
  return { base, rails };
}

/* ---------- API ---------- */
export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private k = 1;
  private sp!: Sprites;
  private base!: Cv;
  private rails!: Cv;
  constructor(private canvas: Cv, private g: FlipperGame, private reduced: boolean) {
    this.ctx = canvas.getContext('2d', { alpha: false })!;
  }
  /** Taille CSS donnée : prépare les calques à la résolution de l'écran. */
  resize(cssW: number, cssH: number, dpr: number): void {
    const d = Math.min(2, Math.max(1, dpr));
    this.canvas.width = Math.round(cssW * d); this.canvas.height = Math.round(cssH * d);
    this.k = (cssW * d) / BW;
    this.sp = buildSprites(this.k);
    const st = buildStatic(this.k, this.g, this.sp, themeOf(this.g.level));
    this.base = st.base; this.rails = st.rails;
  }
  /** Nouvelle ambiance (changement de niveau). */
  retheme(): void { const st = buildStatic(this.k, this.g, this.sp, themeOf(this.g.level)); this.base = st.base; this.rails = st.rails; }
  setGame(g: FlipperGame): void { this.g = g; const st = buildStatic(this.k, g, this.sp, themeOf(g.level)); this.base = st.base; this.rails = st.rails; }

  draw(v: Visual): void {
    const c = this.ctx, g = this.g, sp = this.sp, k = this.k;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    c.drawImage(this.base, 0, 0);
    c.setTransform(k, 0, 0, k, v.jx * k, v.jy * k);

    // halo des rails qui monte avec le combo
    if (v.glow > 0.02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(0.7, v.glow * 0.7); c.drawImage(this.rails, 0, 0, BW, BH); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }

    // rampe allumée
    if (g.rampLit || g.rampT > 0) {
      const p = 0.55 + 0.45 * Math.sin(v.t * 6);
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.28 + 0.3 * p; c.lineCap = 'round'; c.strokeStyle = GOLD; c.lineWidth = 16; c.beginPath(); c.moveTo(34, 350); c.lineTo(34, 132); c.stroke(); c.restore();
      c.save(); c.fillStyle = CREAM; for (let i = 0; i < 6; i++) { const y = 340 - ((v.t * 120 + i * 36) % 210); c.globalAlpha = 0.5 + 0.4 * p; c.beginPath(); c.moveTo(34, y - 6); c.lineTo(40, y + 3); c.lineTo(28, y + 3); c.closePath(); c.fill(); } c.restore();
    }
    // zone secrète ouverte
    if (g.secretT > 0) {
      const p = 0.5 + 0.5 * Math.sin(v.t * 8);
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5 + 0.4 * p; c.drawImage(sp.glowPink, RAMP.secret.x - 22, RAMP.secret.y - 22, 44, 44); c.restore();
      heartPath(c, RAMP.secret.x, RAMP.secret.y - 1, 6 + p); c.fillStyle = '#ffe3f0'; c.fill();
    }

    // cibles allumées
    const lit = (id: string): number => v.lit[id] ?? 0;
    STARS.forEach((st, i) => {
      if (!g.stars[i]) return;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.55 + lit(st.id) * 0.45; c.drawImage(sp.glowGold, st.x - 20, st.y - 20, 40, 40); c.restore();
      starPath(c, st.x, st.y, 10.5, 4.6); c.fillStyle = GOLD; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke();
    });
    LANES.forEach((l, i) => {
      if (!g.lanes[i]) return;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6 + 0.3 * Math.sin(v.t * 7 + i); c.drawImage(sp.glowPink, l.x - 17, l.y - 17, 34, 34); c.restore();
      heartPath(c, l.x, l.y, 6.4); c.fillStyle = '#ff7eb6'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke();
    });
    DIAMONDS.forEach((d, i) => {
      if (!g.diamonds[i]) return;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.55; c.drawImage(sp.glow, d.x - 16, d.y - 16, 32, 32); c.restore();
      diamondPath(c, d.x, d.y, 8.5); c.fillStyle = '#bfe8ff'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke();
    });

    // élastiques : éclat à l'impact
    for (const s of ['l', 'r'] as const) {
      const f = v.sling[s] ?? 0;
      if (f > 0.02) {
        const X = (x: number): number => (s === 'l' ? x : mirX(x));
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = f; c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(X(66), 420); c.lineTo(X(100), 492); c.stroke(); c.restore();
      }
    }

    // bumpers
    for (const b of g.bumpers) {
      const f = v.bumper[b.id] ?? 0;
      const sc = 1 + f * 0.16;
      const size = (b.r * 2 + 14) * sc;
      if (f > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, f * 0.95); c.drawImage(sp.glowPink, b.x - b.r * 2.1, b.y - b.r * 2.1, b.r * 4.2, b.r * 4.2); c.restore(); }
      c.drawImage(sp.bumper, b.x - size / 2, b.y - size / 2, size, size);
      if (f > 0.35) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = (f - 0.35) * 0.9; c.beginPath(); c.arc(b.x, b.y, b.r - 1, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill(); c.restore(); }
    }

    // plongeur
    {
      const pull = v.charge * 30;
      c.save(); c.strokeStyle = '#c4a8ff'; c.lineWidth = 2; c.beginPath();
      const y0 = PLUNGER.y + 12 + pull;
      c.moveTo(PLUNGER.x - 7, y0); for (let i = 0; i < 6; i++) { c.lineTo(PLUNGER.x + (i % 2 ? -7 : 7), y0 + 2 + ((628 - y0) * (i + 1)) / 6); } c.stroke();
      const grd = c.createLinearGradient(PLUNGER.x - 12, 0, PLUNGER.x + 12, 0); grd.addColorStop(0, '#ffd1e6'); grd.addColorStop(1, '#ff8fc0');
      c.fillStyle = grd; c.fillRect(PLUNGER.x - 11, y0 - 6, 22, 7); c.restore();
    }

    // billes + traînées
    const ballPull = g.phase === 'ready' ? v.charge * 30 : 0;
    for (const b of g.w.balls) {
      const tr = v.trail.get(b.id);
      if (tr && tr.length > 1) {
        const sp2 = Math.hypot(b.vx, b.vy);
        const a0 = Math.min(0.5, sp2 / 1800);
        c.save(); c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < tr.length; i++) { const t = (i + 1) / tr.length; c.globalAlpha = a0 * t * 0.8; const r = 3 + 5 * t; c.drawImage(sp.glowPink, tr[i].x - r, tr[i].y - r, r * 2, r * 2); }
        c.restore();
      }
      const by = b.y + ballPull;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.28 + (g.multiball ? 0.15 : 0); c.drawImage(sp.glow, b.x - 15, by - 15, 30, 30); c.restore();
      c.drawImage(sp.ball, b.x - 12, by - 12, 24, 24);
    }

    // batteurs
    for (const f of g.w.flippers) {
      const tip = flipperTip(f);
      const ang = Math.atan2(tip.y - f.pivot.y, tip.x - f.pivot.x);
      c.save(); c.translate(f.pivot.x, f.pivot.y); c.rotate(ang);
      const L = f.len, r0 = f.r0 + 1.5, r1 = f.r1 + 1;
      c.beginPath(); c.moveTo(0, -r0); c.lineTo(L, -r1); c.arc(L, 0, r1, -Math.PI / 2, Math.PI / 2); c.lineTo(0, r0); c.arc(0, 0, r0, Math.PI / 2, -Math.PI / 2); c.closePath();
      const gr = c.createLinearGradient(0, -r0, 0, r0); gr.addColorStop(0, '#fff2c0'); gr.addColorStop(0.45, GOLD); gr.addColorStop(1, '#d99a3c');
      if (f.held) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.25; c.fillStyle = PINK2; c.fill(); c.restore(); }
      c.fillStyle = gr; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff6dc'; c.stroke();
      c.beginPath(); c.arc(0, 0, 3.2, 0, Math.PI * 2); c.fillStyle = '#ff8fc0'; c.fill();
      c.globalAlpha = 0.5; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(L * 0.45, -r0 * 0.35, L * 0.32, 1.4, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // étincelles : additives, petites, loin de la bille
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const s of v.sparks) {
      const t = s.life / s.max;
      c.globalAlpha = Math.max(0, Math.min(1, t * 1.4));
      if (s.kind === 0) { const r = s.size * (0.5 + 0.7 * t); c.drawImage(sp.spark, s.x - r, s.y - r, r * 2, r * 2); }
      else if (s.kind === 1) { const r = s.size; c.drawImage(sp.heart, s.x - r, s.y - r, r * 2, r * 2); }
      else { const r = s.size; c.save(); c.translate(s.x, s.y); c.rotate(v.t * 3 + s.hue); c.drawImage(sp.star, -r, -r, r * 2, r * 2); c.restore(); }
    }
    c.restore();

    // scores flottants
    c.save(); c.textAlign = 'center'; c.lineJoin = 'round';
    for (const p of v.pops) {
      const t = 1 - p.life / p.max;
      const rise = 26 * (1 - Math.pow(1 - t, 2));
      const sc = t < 0.12 ? 0.6 + (t / 0.12) * 0.55 : 1.15 - Math.min(0.15, (t - 0.12) * 0.3);
      c.globalAlpha = t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.3) : 1;
      c.font = `800 ${Math.round((p.big ? 20 : 14) * sc)}px "Baloo 2", system-ui, sans-serif`;
      c.lineWidth = 3.5; c.strokeStyle = 'rgba(60,20,90,.75)'; c.strokeText(p.text, p.x, p.y - rise);
      c.fillStyle = p.color; c.fillText(p.text, p.x, p.y - rise);
    }
    c.restore();

    // éclair doux (jackpot) : voile fin sur les bords, jamais au centre de la bille
    if (v.flash > 0.02) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = v.flash * 0.35;
      const gr = c.createRadialGradient(MID_X, 320, 190, MID_X, 320, 420); gr.addColorStop(0, 'rgba(255,200,230,0)'); gr.addColorStop(1, 'rgba(255,200,230,1)');
      c.fillStyle = gr; c.fillRect(0, 0, BW, BH); c.restore();
    }
    void ARC; void this.reduced;
  }
}
