/**
 * Collection d'hiver (Noël) de Radia : pulls, robes de soirée, manteaux, bonnets, écharpe, boucles d'oreilles.
 * Enregistrés dans les tables de avatar.ts par installNoel() (appelée en bas de avatar.ts). Mêmes repères et mêmes conventions
 * que avatarClothes.ts / avatarStyle.ts : le corps et le visage de Radia ne changent jamais, seuls les vêtements sont dessinés.
 * Attention : aucune const de niveau module utilisée avant installNoel() (import circulaire).
 */
import type { ClothId } from '../../../data/world/ids';
import { shade } from '../kit';
import { CX, INK, GOLD, lg, fs, line, dot, clipped, sheen, torso, genDress, EXTRA, SLEEVES, TOPS, DRESSES, JACKETS } from './avatar';
import type { C, TorsoO } from './avatar';
import { radiaParts as P } from '../characters';

function inHead(ctx: C, fn: () => void): void {
  ctx.save();
  ctx.translate(P.HEAD_X, P.HEAD_Y);
  ctx.scale(P.HEAD_K, P.HEAD_K);
  fn();
  ctx.restore();
}

function flake(ctx: C, x: number, y: number, r: number, col: string, lw = 1.4): void {
  ctx.save();
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI;
    ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- pulls
interface KnitO { col: string; c0: string; c1: string; band: string; accent: string; motif: 'hearts' | 'flakes' | 'nordic'; rib: string }
function knit(ctx: C, k: KnitO): void {
  const o: TorsoO = { hem: 322, hemW: 56, waist: 50, shW: 59, neck: 'crew', nd: 8, wy: 272 };
  torso(ctx, o);
  fs(ctx, lg(ctx, 60, 170, 180, o.hem, k.c0, k.col, k.c1), 2.4);
  clipped(ctx, (c) => torso(c, o), () => {
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(40,10,30,0.14)';
    ctx.beginPath(); for (let x = CX - 64; x <= CX + 64; x += 5) { ctx.moveTo(x, 176); ctx.lineTo(x + (x - CX) * 0.02, o.hem); } ctx.stroke();
    // bande décorative à hauteur de poitrine
    ctx.fillStyle = k.band; ctx.fillRect(CX - 70, 214, 140, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(CX - 70, 214, 140, 3); ctx.fillRect(CX - 70, 241, 140, 3);
    for (let i = -4; i <= 4; i++) {
      const x = CX + i * 16, y = 229;
      if (k.motif === 'hearts') { ctx.fillStyle = k.accent; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.bezierCurveTo(x - 9, y - 2, x - 4, y - 9, x, y - 3); ctx.bezierCurveTo(x + 4, y - 9, x + 9, y - 2, x, y + 6); ctx.fill(); }
      else if (k.motif === 'flakes') flake(ctx, x, y, 5.4, k.accent, 1.5);
      else { ctx.fillStyle = k.accent; ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 6, y); ctx.lineTo(x, y + 7); ctx.lineTo(x - 6, y); ctx.closePath(); ctx.fill(); dot(ctx, x + 8, y - 9, 1.6, k.accent); dot(ctx, x + 8, y + 9, 1.6, k.accent); }
    }
    // petits points de neige sous la bande
    for (let r = 0; r < 4; r++) for (let i = -4; i <= 4; i++) dot(ctx, CX + i * 15 + (r % 2) * 7, 262 + r * 14, 1.3, 'rgba(255,255,255,0.45)');
    sheen(ctx, 66, 176, 176, o.hem, 0.16);
    ctx.fillStyle = k.rib; ctx.fillRect(CX - 70, o.hem - 10, 140, 16);
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 1; ctx.beginPath(); for (let x = CX - 66; x < CX + 66; x += 4) { ctx.moveTo(x, o.hem - 10); ctx.lineTo(x, o.hem + 6); } ctx.stroke();
  });
  // col roulé
  ctx.beginPath(); ctx.moveTo(CX - 24, 160); ctx.quadraticCurveTo(CX, 182, CX + 24, 160); ctx.lineTo(CX + 24, 166); ctx.quadraticCurveTo(CX, 178, CX - 24, 166); ctx.closePath();
  fs(ctx, k.rib, 2);
}

// ---------------------------------------------------------------- manteaux
interface CoatO { col: string; c0: string; c1: string; fur: boolean; belt?: string }
function coat(ctx: C, k: CoatO): void {
  const hem = 354;
  const o: TorsoO = { hem, hemW: 68, waist: 50, shW: 61, neck: 'v', nd: 56, wy: 266 };
  torso(ctx, o);
  fs(ctx, lg(ctx, 60, 170, 180, hem, k.c0, k.col, k.c1), 2.5);
  clipped(ctx, (c) => torso(c, o), () => {
    sheen(ctx, 64, 176, 176, hem, 0.18);
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(CX - 80, hem - 10, 160, 14);
    line(ctx, [[CX, 214], [CX, hem]], 'rgba(0,0,0,0.3)', 1.4, false);
    if (k.belt) { ctx.fillStyle = k.belt; ctx.fillRect(CX - 70, 262, 140, 12); dot(ctx, CX, 268, 4.2, GOLD, INK, 1.2); }
  });
  for (const y of [226, 246, 290, 318]) dot(ctx, CX + 7, y, 3.2, GOLD, INK, 1.1);
  // revers
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(CX + s * 20, 160); ctx.lineTo(CX + s * 46, 178); ctx.lineTo(CX + s * 36, 196); ctx.lineTo(CX + s * 20, 218); ctx.lineTo(CX + s * 3, 220); ctx.lineTo(CX + s * 2, 190); ctx.closePath();
    fs(ctx, lg(ctx, CX - 50, 160, CX + 50, 220, shade(k.c0, 0.1), k.col), 1.9);
  }
  if (k.fur) {
    // col de fourrure blanche duveteux
    ctx.beginPath(); ctx.moveTo(CX - 30, 160);
    for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(CX - 30 + i * 10 - 5, 160 + (i % 2 ? 24 : 34), CX - 30 + i * 10, 162 + (i % 2) * 6);
    ctx.lineTo(CX + 30, 156); ctx.lineTo(CX - 30, 156); ctx.closePath();
    fs(ctx, lg(ctx, 0, 156, 0, 196, '#FFFFFF', '#EFE6F4'), 2);
    for (let i = 0; i < 6; i++) dot(ctx, CX - 24 + i * 10, 170 + (i % 2) * 8, 1.4, 'rgba(180,160,200,0.5)');
  }
}

// ---------------------------------------------------------------- écharpe
function scarfNoel(ctx: C): void {
  const col = '#D94656';
  const pan = (dx: number, len: number, rot: number) => {
    ctx.save(); ctx.translate(CX + dx, 186); ctx.rotate(rot);
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(10, len); ctx.lineTo(-10, len); ctx.closePath();
    fs(ctx, lg(ctx, -8, 0, 8, len, shade(col, 0.2), col, shade(col, -0.2)), 1.8);
    clipped(ctx, (c) => { c.beginPath(); c.rect(-10, 0, 20, len); }, () => {
      ctx.fillStyle = '#FFFFFF'; for (let y = 9; y < len; y += 16) ctx.fillRect(-10, y, 20, 6);
      ctx.strokeStyle = '#F6E3D0'; ctx.lineWidth = 2; for (let x = -8; x <= 8; x += 4) { ctx.beginPath(); ctx.moveTo(x, len - 1); ctx.lineTo(x, len + 6); ctx.stroke(); }
    });
    ctx.restore();
  };
  pan(-28, 66, 0.12); pan(-15, 50, -0.1);
  ctx.beginPath();
  ctx.moveTo(CX - 28, 158); ctx.bezierCurveTo(CX - 30, 176, CX - 20, 188, CX, 190); ctx.bezierCurveTo(CX + 20, 188, CX + 30, 176, CX + 28, 158);
  ctx.lineTo(CX + 24, 156); ctx.bezierCurveTo(CX + 22, 168, CX + 14, 176, CX, 177); ctx.bezierCurveTo(CX - 14, 176, CX - 22, 168, CX - 24, 156); ctx.closePath();
  fs(ctx, lg(ctx, CX - 30, 160, CX + 30, 190, shade(col, 0.22), col, shade(col, -0.18)), 1.9);
  clipped(ctx, (c) => { c.beginPath(); c.arc(CX, 183, 31, 0, Math.PI * 2); c.closePath(); }, () => {
    ctx.fillStyle = '#FFFFFF'; for (let i = -3; i <= 3; i++) { ctx.save(); ctx.translate(CX + i * 9, 176); ctx.rotate(0.35); ctx.fillRect(-2.2, -10, 4.4, 28); ctx.restore(); }
  });
  dot(ctx, CX - 22, 182, 7.2, shade(col, 0.1), INK, 1.8);
}

// ---------------------------------------------------------------- tête
const RIM = (ctx: C): void => {
  ctx.beginPath();
  ctx.moveTo(-100, -44); ctx.bezierCurveTo(-90, -66, -70, -82, -40, -86); ctx.bezierCurveTo(0, -90, 50, -76, 88, -62);
};

function pom(ctx: C, x: number, y: number, r: number): void {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  fs(ctx, lg(ctx, x - r, y - r, x + r, y + r, '#FFFFFF', '#E9DFF2'), 2.2);
  for (let i = 0; i < 6; i++) dot(ctx, x - r * 0.5 + (i % 3) * r * 0.45, y - r * 0.3 + Math.floor(i / 3) * r * 0.6, r * 0.12, 'rgba(170,150,200,0.45)');
}

function santa(ctx: C): void {
  inHead(ctx, () => {
    const body = (): void => {
      ctx.beginPath();
      ctx.moveTo(-98, -46);
      ctx.bezierCurveTo(-104, -100, -70, -140, -20, -150);
      ctx.bezierCurveTo(30, -156, 80, -140, 100, -112);
      ctx.bezierCurveTo(108, -96, 104, -84, 96, -78);
      ctx.bezierCurveTo(70, -92, 34, -98, -4, -96);
      ctx.bezierCurveTo(-48, -94, -80, -78, -98, -46);
      ctx.closePath();
    };
    body();
    fs(ctx, lg(ctx, -100, -150, 100, -60, '#FF6F7E', '#DB3B52', '#A5203A'), 2.6);
    clipped(ctx, body, () => { ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.moveTo(-60, -120); ctx.quadraticCurveTo(-10, -140, 50, -130); ctx.stroke(); });
    // bord de fourrure blanche
    RIM(ctx); ctx.lineCap = 'round';
    ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 21; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(190,170,215,0.45)'; ctx.setLineDash([4, 9]); ctx.stroke(); ctx.setLineDash([]);
    pom(ctx, 104, -92, 15);
  });
}

function antlers(ctx: C): void {
  inHead(ctx, () => {
    RIM(ctx); ctx.lineCap = 'round';
    ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = '#E6B652'; ctx.stroke();
    for (const s of [-1, 1]) {
      const bx = s * 52, by = -84;
      const stroke = (pts: number[][], w: number, col: string): void => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); };
      const main = [[bx, by], [bx + s * 6, by - 26], [bx + s * 18, by - 48], [bx + s * 20, by - 72]];
      stroke(main, 11, INK); stroke([[bx + s * 6, by - 26], [bx + s * 30, by - 38], [bx + s * 38, by - 54]], 9, INK); stroke([[bx + s * 16, by - 48], [bx - s * 4, by - 64]], 8, INK);
      stroke(main, 7, '#B07C5A'); stroke([[bx + s * 6, by - 26], [bx + s * 30, by - 38], [bx + s * 38, by - 54]], 5.2, '#B07C5A'); stroke([[bx + s * 16, by - 48], [bx - s * 4, by - 64]], 4.4, '#B07C5A');
      dot(ctx, bx + s * 20, by - 74, 5, '#FF7FA6', INK, 1.4);
      dot(ctx, bx + s * 38, by - 56, 4.2, '#FFD479', INK, 1.3);
    }
    dot(ctx, 0, -86, 6, '#E8484F', INK, 1.5);
  });
}

function beanie(ctx: C): void {
  inHead(ctx, () => {
    const dome = (): void => {
      ctx.beginPath();
      ctx.moveTo(-98, -44); ctx.bezierCurveTo(-110, -100, -76, -138, -4, -142); ctx.bezierCurveTo(70, -140, 108, -104, 94, -62);
      ctx.bezierCurveTo(60, -78, 10, -88, -36, -86); ctx.bezierCurveTo(-70, -84, -90, -66, -98, -44); ctx.closePath();
    };
    dome();
    fs(ctx, lg(ctx, -100, -142, 100, -60, '#FFFFFF', '#F6DCE2', '#E7B9C6'), 2.6);
    clipped(ctx, dome, () => {
      ctx.fillStyle = '#E8484F';
      for (let i = -5; i <= 5; i++) { ctx.save(); ctx.translate(i * 20, -100); ctx.rotate(i * 0.07); ctx.fillRect(-5, -60, 10, 130); ctx.restore(); }
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(-40, -112, 36, 8, -0.3, 0, Math.PI * 2); ctx.fill();
    });
    RIM(ctx); ctx.lineCap = 'round';
    ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 17; ctx.strokeStyle = '#F5EBDD'; ctx.stroke();
    ctx.lineWidth = 17; ctx.strokeStyle = 'rgba(180,140,120,0.35)'; ctx.setLineDash([2.2, 6]); ctx.stroke(); ctx.setLineDash([]);
    pom(ctx, -2, -146, 14);
  });
}

function starClip(ctx: C): void {
  inHead(ctx, () => {
    ctx.save();
    ctx.translate(58, -92);
    ctx.rotate(0.25);
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,214,120,0.28)'; ctx.fill();
    // étoile dorée
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 9 : 19; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath();
    fs(ctx, lg(ctx, -18, -18, 18, 18, '#FFF6C8', '#FFD25A', '#D9A02C'), 2.4, '#6A4418');
    // petit cœur rose au centre
    ctx.beginPath(); ctx.moveTo(0, 7); ctx.bezierCurveTo(-11, -1, -5, -9, 0, -3); ctx.bezierCurveTo(5, -9, 11, -1, 0, 7); ctx.closePath();
    fs(ctx, '#FF75A8', 1.4, '#6A1A3A');
    dot(ctx, -9, -10, 2, '#FFFFFF');
    ctx.restore();
    ctx.save(); ctx.translate(86, -66); dot(ctx, 0, 0, 4.4, '#FFD25A', '#6A4418', 1.2); ctx.restore();
  });
}

function snowEarrings(ctx: C): void {
  inHead(ctx, () => {
    for (const s of [-1, 1]) {
      const x = s * 72;
      dot(ctx, x, 51, 2.8, '#CFE6FA', INK, 1);
      line(ctx, [[x, 53], [x, 63]], '#9FC3E6', 2, false);
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI; for (const [w, col] of [[4, INK], [2.4, '#E9F6FF']] as const) { ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 11, 76 - Math.sin(a) * 11); ctx.lineTo(x + Math.cos(a) * 11, 76 + Math.sin(a) * 11); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); } }
      ctx.restore();
      dot(ctx, x, 76, 3, '#FFFFFF', '#9FC3E6', 1);
    }
  });
}

// ---------------------------------------------------------------- installation
export function installNoel(): void {
  const set = <T>(tbl: Partial<Record<ClothId, T>>, id: string, v: T): void => { (tbl as Record<string, T>)[id] = v; };

  set(SLEEVES, 'top-noel-sweater', { len: 1, wid: 35, c0: '#E9606F', c1: '#B02E47', cuff: '#F5EBDD' });
  set(TOPS, 'top-noel-sweater', (c) => knit(c, { col: '#D94656', c0: '#F27A87', c1: '#A12A41', band: '#F5EBDD', accent: '#D94656', motif: 'hearts', rib: '#F5EBDD' }));
  set(SLEEVES, 'top-noel-cream', { len: 1, wid: 35, c0: '#FFF4E6', c1: '#E6CDB0', cuff: '#2F7D68' });
  set(TOPS, 'top-noel-cream', (c) => knit(c, { col: '#F6E7D3', c0: '#FFF8EC', c1: '#DFC4A4', band: '#2F7D68', accent: '#FFE29A', motif: 'nordic', rib: '#2F7D68' }));

  set(DRESSES, 'dr-noel-pull', genDress({ col: '#D94656', col2: '#A12A41', accent: '#FFFFFF', hem: 450, flare: 24, pat: 'hearts', neck: 'round', belt: '#F5EBDD', sleeve: { len: 1, wid: 34, c0: '#E9606F', c1: '#A12A41', cuff: '#F5EBDD' } }));
  set(DRESSES, 'dr-noel-velvet', genDress({ col: '#C93A58', col2: '#8E1F3C', accent: '#F3C86B', hem: 560, flare: 36, pat: 'plain', neck: 'sweet', belt: '#F3C86B', scallop: 3, sleeve: { len: 0.9, wid: 31, c0: '#D9506C', c1: '#8E1F3C', cuff: '#F3C86B' } }));
  set(DRESSES, 'dr-noel-evening', genDress({ col: '#2F7D68', col2: '#175040', accent: '#F3C86B', hem: 590, flare: 30, pat: 'plain', neck: 'v', belt: '#F3C86B' }));
  set(DRESSES, 'dr-noel-snow', genDress({ col: '#FBFBFF', col2: '#D3E1F5', accent: '#AFC7EA', hem: 580, flare: 42, pat: 'lace', neck: 'sweet', belt: '#C7D8F0', scallop: 5, sleeve: { len: 0.3, wid: 36, c0: '#FFFFFF', c1: '#D3E1F5', hem: true, puff: '#EAF2FF' } }));

  set(JACKETS, 'jk-noel-coat', { draw: (c) => coat(c, { col: '#C93A58', c0: '#E5607A', c1: '#8E1F3C', fur: true }), sleeve: { len: 1, wid: 33, c0: '#DB4D69', c1: '#8E1F3C', cuff: '#FFFFFF' } });
  set(JACKETS, 'jk-noel-camel', { draw: (c) => coat(c, { col: '#C9A27A', c0: '#E3C39F', c1: '#9C7650', fur: false, belt: '#8A5B3A' }), sleeve: { len: 1, wid: 33, c0: '#D8B590', c1: '#9C7650', cuff: '#8A5B3A' } });

  EXTRA.neck['ac-noel-scarf'] = scarfNoel;
  EXTRA.face['hd-flipper-star'] = starClip;
  EXTRA.face['hd-noel-santa'] = santa;
  EXTRA.face['hd-noel-antlers'] = antlers;
  EXTRA.face['hd-noel-beanie'] = beanie;
  EXTRA.face['ea-noel-snow'] = snowEarrings;
}
