/**
 * Ambiance de Noël de l'accueil : neige (3 profondeurs), étoiles qui scintillent, guirlande de petites lumières colorées.
 * Deux canvas SANS interaction (pointer-events:none) : un derrière les menus, un devant avec quelques gros flocons flous
 * cantonnés aux marges (jamais sur les boutons ni les visages). Mode « animations réduites » : une image fixe, aucune boucle.
 */

const BULBS = ['#FF7FA6', '#FFD479', '#9AD8FF', '#C3A8FF', '#8FE3B8'];

export interface XmasFx { dispose: () => void; resize: () => void }

interface Flake { x: number; y: number; vy: number; amp: number; ph: number; sp: number; s: number; a: number }

function sprite(size: number, blur: number, alpha: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  const d = Math.ceil(size * 2 + blur * 2 + 2);
  c.width = c.height = d;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, d / 2);
  gr.addColorStop(0, `rgba(255,255,255,${alpha})`);
  gr.addColorStop(blur > 0 ? 0.35 : 0.55, `rgba(255,255,255,${alpha * (blur > 0 ? 0.7 : 0.9)})`);
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.beginPath(); g.arc(d / 2, d / 2, d / 2, 0, Math.PI * 2); g.fill();
  return c;
}

function glowSprite(color: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, color); gr.addColorStop(0.25, color); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.globalAlpha = 0.9; g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  g.globalAlpha = 1; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(16, 16, 3.2, 0, 7); g.fill();
  return c;
}

export function mountXmasFx(screen: HTMLElement, art: HTMLElement, opts: { reduced: boolean }): XmasFx {
  const back = document.createElement('canvas');
  const front = document.createElement('canvas');
  back.className = 'xmas-fx xmas-back'; front.className = 'xmas-fx xmas-front';
  back.setAttribute('aria-hidden', 'true'); front.setAttribute('aria-hidden', 'true');
  screen.append(back, front);
  const bg = back.getContext('2d')!, fg = front.getContext('2d')!;
  let W = 0, H = 0, dpr = 1, artTop = 0;
  const sprites = [sprite(1.6, 0, 0.95), sprite(2.6, 0, 0.9), sprite(4.2, 1.5, 0.7)];
  const big = sprite(11, 7, 0.55);
  const bulbs = BULBS.map(glowSprite);
  let flakes: Flake[] = [];
  let fronts: Flake[] = [];
  let stars: { x: number; y: number; r: number; ph: number }[] = [];
  let raf = 0, alive = true, last = 0, t = 0;
  const rnd = (a: number, b: number): number => a + Math.random() * (b - a);

  const resize = (): void => {
    const r = screen.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const cv of [back, front]) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ar = art.getBoundingClientRect();
    artTop = ar.top - r.top;
    const n = Math.round(Math.min(70, Math.max(28, (W * H) / 5200)));
    flakes = Array.from({ length: n }, () => {
      const k = Math.random();
      const layer = k < 0.55 ? 0 : k < 0.88 ? 1 : 2;
      return { x: rnd(0, W), y: rnd(-20, H), vy: [rnd(14, 24), rnd(22, 36), rnd(34, 52)][layer], amp: rnd(6, 26), ph: rnd(0, 7), sp: rnd(0.4, 1.3), s: layer, a: rnd(0.55, 1) };
    });
    fronts = Array.from({ length: 5 }, (_, i) => ({ x: i % 2 ? rnd(W * 0.88, W * 0.99) : rnd(W * 0.0, W * 0.1), y: rnd(0, H), vy: rnd(48, 78), amp: rnd(6, 14), ph: rnd(0, 7), sp: rnd(0.4, 0.9), s: 3, a: rnd(0.5, 0.85) }));
    stars = Array.from({ length: 16 }, () => ({ x: rnd(0.04, 0.96) * W, y: rnd(0.05, 0.3) * H, r: rnd(2.2, 4.6), ph: rnd(0, 7) }));
  };

  const drawStatic = (): void => {
    bg.setTransform(dpr, 0, 0, dpr, 0, 0); bg.clearRect(0, 0, W, H);
    fg.setTransform(dpr, 0, 0, dpr, 0, 0); fg.clearRect(0, 0, W, H);
    drawStars(0.8);
    drawGarland(0);
    for (const f of flakes.slice(0, 22)) { const sp = sprites[f.s]; bg.globalAlpha = f.a * 0.8; bg.drawImage(sp, f.x - sp.width / 2, f.y - sp.height / 2); }
    bg.globalAlpha = 1;
  };

  function drawStars(k: number): void {
    for (const s of stars) {
      const a = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.6 + s.ph))) * k;
      bg.globalAlpha = a; bg.fillStyle = '#FFF6D8';
      bg.beginPath();
      const r = s.r * (0.8 + 0.4 * a);
      bg.moveTo(s.x, s.y - r * 2); bg.quadraticCurveTo(s.x, s.y, s.x + r * 2, s.y); bg.quadraticCurveTo(s.x, s.y, s.x, s.y + r * 2);
      bg.quadraticCurveTo(s.x, s.y, s.x - r * 2, s.y); bg.quadraticCurveTo(s.x, s.y, s.x, s.y - r * 2);
      bg.fill();
    }
    bg.globalAlpha = 1;
  }

  function drawGarland(tt: number): void {
    const y0 = Math.max(60, artTop - 4);
    const swags = 3;
    bg.lineWidth = 1.5; bg.strokeStyle = 'rgba(70,45,90,0.55)';
    let idx = 0;
    for (let sI = 0; sI < swags; sI++) {
      const x0 = (W / swags) * sI - 4, x1 = (W / swags) * (sI + 1) + 4, sag = 18;
      bg.beginPath(); bg.moveTo(x0, y0); bg.quadraticCurveTo((x0 + x1) / 2, y0 + sag * 2, x1, y0); bg.stroke();
      const n = 5;
      for (let i = 1; i <= n; i++) {
        const u = i / (n + 1);
        const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
        const y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (y0 + sag * 2) + u * u * y0;
        const on = 0.6 + 0.4 * Math.sin(tt * 2.2 + idx * 1.7);
        bg.globalAlpha = on;
        const sp = bulbs[idx % bulbs.length];
        bg.drawImage(sp, x - 11, y - 8, 22, 22);
        idx++;
      }
    }
    bg.globalAlpha = 1;
  }

  const frame = (now: number): void => {
    if (!alive) return;
    if (!screen.isConnected) { dispose(); return; }
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now; t += dt;
    const wind = Math.sin(t * 0.17) * 14;
    bg.setTransform(dpr, 0, 0, dpr, 0, 0); bg.clearRect(0, 0, W, H);
    fg.setTransform(dpr, 0, 0, dpr, 0, 0); fg.clearRect(0, 0, W, H);
    drawStars(1);
    drawGarland(t);
    for (const f of flakes) {
      f.y += f.vy * dt;
      if (f.y > H + 12) { f.y = -12; f.x = rnd(0, W); }
      const x = f.x + Math.sin(t * f.sp + f.ph) * f.amp + wind * (0.4 + f.s * 0.3);
      const sp = sprites[f.s];
      bg.globalAlpha = f.a;
      bg.drawImage(sp, x - sp.width / 2, f.y - sp.height / 2);
    }
    bg.globalAlpha = 1;
    for (const f of fronts) {
      f.y += f.vy * dt;
      if (f.y > H + 30) { f.y = -30; f.x = f.x < W / 2 ? rnd(0, W * 0.1) : rnd(W * 0.88, W * 0.99); }
      const x = f.x + Math.sin(t * f.sp + f.ph) * f.amp;
      fg.globalAlpha = f.a * 0.8;
      fg.drawImage(big, x - big.width / 2, f.y - big.height / 2);
    }
    fg.globalAlpha = 1;
  };

  const onResize = (): void => { resize(); if (opts.reduced) drawStatic(); };
  window.addEventListener('resize', onResize);
  // la mise en page (art) peut encore bouger juste après l'affichage : on mesure deux fois
  resize();
  const m1 = window.setTimeout(onResize, 120), m2 = window.setTimeout(onResize, 700);
  if (opts.reduced) drawStatic();
  else raf = requestAnimationFrame((n) => { last = n; frame(n); });

  function dispose(): void {
    if (!alive) return;
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    window.clearTimeout(m1); window.clearTimeout(m2);
    back.remove(); front.remove();
  }
  return { dispose, resize: onResize };
}
