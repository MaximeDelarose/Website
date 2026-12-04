/**
 * Flipper ♡ — écran de jeu : commandes tactiles (moitié gauche / droite = batteurs, plongeur à droite), boucle d'animation,
 * sons, vibrations légères, interface (score, billes, multiplicateur, objectif), pause, fin de partie, récompenses plafonnées.
 */
import './flipper.css';
import { h, tap } from '../ui/dom';
import { ui } from '../ui/ui';
import { audio, game, reducedFx, save } from '../core/app';
import { haptic } from '../core/haptics';
import { fmt } from '../core/wallet';
import { parisKey, trustedNow } from '../season/clock';
import { BALLS_PER_GAME, OBJECTIVES, currentObjective, launch, newGame, press, update, type Fx, type FlipperGame } from './game';
import { Renderer, newVisual, type Visual } from './render';
import { settle, type Payout } from './rewards';
import { levelDef, MAX_LEVEL } from './levels';
import { sanitizeFlipper } from '../season/state';

const BW = 360, BH = 640;

function flipperState() {
  const fun = save.data.fun;
  fun.flipper = sanitizeFlipper(fun.flipper);
  return fun.flipper;
}

/** Date de Paris pour les plafonds : jamais en arrière par rapport au dernier jour joué (changer l'horloge ne remet rien à zéro). */
function todayKey(day: string): string {
  const t = parisKey(trustedNow().ms);
  return day && t < day ? day : t;
}

export function openFlipper(): Promise<void> {
  return new Promise((resolve) => {
    const reduced = reducedFx();
    // le décor Phaser de l'accueil est caché par l'écran de jeu : on le met en veille (gros gain de fluidité), réveillé à la sortie
    let phaserSlept = false;
    try { const lp = game().loop; if (lp.running) { lp.sleep(); phaserSlept = true; } } catch { /* ignoré */ }
    let seed = (Date.now() ^ 0x9e3779b9) | 0;
    let g: FlipperGame = newGame(seed);
    const vis: Visual = newVisual();

    /* ----- DOM ----- */
    const score = h('b.fp-score', '0');
    const lvlTxt = h('span.fp-lvltxt');
    const lvlBar = h('i');
    const lvl = h('div.fp-lvl', lvlTxt, h('div.fp-lvlbar', lvlBar));
    const balls = h('div.fp-balls');
    const mult = h('div.fp-mult', '×1');
    const obj = h('div.fp-obj');
    const back = h('button.fp-btn.fp-back', { 'aria-label': 'Pause et retour' }, '‹');
    const pauseBtn = h('button.fp-btn.fp-pause', { 'aria-label': 'Pause' }, '❚❚');
    const hud = h('div.fp-hud', back, h('div.fp-mid', h('small', 'SCORE'), score, lvl), h('div.fp-right', balls, pauseBtn));
    const sub = h('div.fp-sub', obj, mult);
    const canvas = h('canvas.fp-canvas');
    const stage = h('div.fp-stage', canvas);
    const banner = h('div.fp-banner');
    const hint = h('div.fp-hint', h('span', 'Maintiens ici, relâche pour tirer'), h('i', '↓'));
    const flash = h('div.fp-flash');
    stage.append(hint, flash);
    const root = h('div.fp-screen.screen', hud, sub, stage, banner);
    root.style.zIndex = '48';
    ui.root.append(root);

    const rend = new Renderer(canvas, g, reduced);
    let cw = 0, chh = 0;
    const fit = (): void => {
      const r = stage.getBoundingClientRect();
      const sc = Math.min(r.width / BW, r.height / BH);
      cw = Math.floor(BW * sc); chh = Math.floor(BH * sc);
      canvas.style.width = `${cw}px`; canvas.style.height = `${chh}px`;
      rend.resize(cw, chh, window.devicePixelRatio || 1);
    };
    fit();
    const ro = new ResizeObserver(() => { if (stage.clientWidth > 0) fit(); });
    ro.observe(stage);

    /* ----- HUD ----- */
    let shownScore = 0;
    let lastBalls = -1, lastMult = 0, lastObj = '';
    const paintHud = (): void => {
      if (g.balls !== lastBalls) {
        lastBalls = g.balls; balls.replaceChildren();
        for (let i = 0; i < Math.max(BALLS_PER_GAME, g.balls); i++) balls.append(h(`span.fp-ball${i < g.balls ? '.on' : ''}`, '♡'));
      }
      if (g.mult !== lastMult) {
        lastMult = g.mult; mult.textContent = `×${g.mult}`; mult.classList.toggle('hot', g.mult > 1);
        mult.classList.remove('pop'); void mult.offsetWidth; mult.classList.add('pop');
      }
      const o = currentObjective(g);
      const txt = o ? o.text : 'Tous les objectifs ♡';
      if (txt !== lastObj) { lastObj = txt; obj.textContent = ''; obj.append(h('span.fp-star', '★'), h('span', txt)); }
    };
    let lastLvl = -1;
    const paintLevel = (): void => {
      const d = g.level <= MAX_LEVEL ? levelDef(g.level) : null;
      const prev = g.level > 1 ? levelDef(g.level - 1).goal : 0;
      lvlTxt.textContent = d ? `Niveau ${g.level} · ${fmt(d.goal)}` : 'Niveau max ♡';
      lvlBar.style.width = `${d ? Math.max(0, Math.min(100, ((g.score - prev) / (d.goal - prev)) * 100)) : 100}%`;
      lastLvl = g.level;
    };
    const paintScore = (dt: number): void => {
      if (shownScore < g.score) { shownScore = Math.min(g.score, shownScore + Math.max(37, (g.score - shownScore) * Math.min(1, dt * 9))); score.textContent = fmt(Math.round(shownScore)); }
    };

    /* ----- effets ----- */
    const MAXSP = reduced ? 70 : 260;
    const spark = (x: number, y: number, a: number, sp: number, o: { kind?: 0 | 1 | 2; size?: number; life?: number; g?: number } = {}): void => {
      if (vis.sparks.length >= MAXSP) return;
      const life = o.life ?? 0.5 + Math.random() * 0.4;
      vis.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, max: life, size: o.size ?? 2 + Math.random() * 2.2, kind: o.kind ?? 0, hue: Math.random() * 6, g: o.g ?? 260 });
    };
    const burst = (x: number, y: number, n: number, sp = 140, kind: 0 | 1 | 2 = 0): void => {
      const k = reduced ? Math.ceil(n / 3) : n;
      for (let i = 0; i < k; i++) spark(x, y, Math.random() * Math.PI * 2, sp * (0.35 + Math.random() * 0.8), { kind: i % 5 === 0 ? kind : 0 });
    };
    /** Pluie d'étincelles dorées sur le haut du plateau (gros combos) : légère, retombe doucement. */
    const shower = (n: number): void => {
      const k = reduced ? Math.ceil(n / 4) : n;
      for (let i = 0; i < k; i++) spark(30 + Math.random() * 290, 30 + Math.random() * 40, Math.PI / 2 + (Math.random() - 0.5), 30 + Math.random() * 60, { kind: i % 4 === 0 ? 2 : 0, size: 2 + Math.random() * 2.4, life: 0.9 + Math.random() * 0.7, g: 190 });
    };
    const pop = (x: number, y: number, text: string, big: boolean, color = '#ffe9a8'): void => { if (vis.pops.length < 14) vis.pops.push({ x: Math.max(24, Math.min(BW - 24, x)), y, text, life: big ? 1.15 : 0.8, max: big ? 1.15 : 0.8, big, color }); };
    let bannerT = 0;
    const showBanner = (text: string, subtxt: string | undefined, tone: string): void => {
      banner.className = `fp-banner ${tone}`; banner.replaceChildren(h('b', text), ...(subtxt ? [h('small', subtxt)] : []));
      void banner.offsetWidth; banner.classList.add('on'); bannerT = tone === 'jackpot' ? 2.0 : 1.5;
    };
    const jolt = (a: number): void => { if (!reduced) { vis.jx = (Math.random() - 0.5) * a; vis.jy = (Math.random() - 0.5) * a; } };
    const pitch = (): number => 1 + Math.min(g.combo, 20) * 0.045;

    const onFx = (f: Fx): void => {
      switch (f.t) {
        case 'bumper':
          vis.bumper[f.id] = 1; burst(f.x, f.y, 8, 170); audio.play('fpBumper', pitch()); haptic('fpBump'); jolt(1.2); break;
        case 'sling': vis.sling[f.side] = 1; audio.play('fpSling'); haptic('fpBump'); burst(f.x, f.y, 5, 110); break;
        case 'wall': if (f.speed > 520) audio.play('fpWall', 0.9 + Math.random() * 0.3); break;
        case 'flip': audio.play('fpFlip'); haptic('fpFlip'); if (f.speed > 500) burst(f.x, f.y, 4, 90); break;
        case 'flipper': if (f.up) audio.play('fpFlip', 0.8); break;
        case 'light': {
          vis.lit[f.id] = 1; burst(f.x, f.y, f.kind === 'star' ? 14 : 9, 120, f.kind === 'lane' ? 1 : 2);
          audio.play(f.kind === 'star' ? 'fpStar' : 'fpTarget', 1 + (f.kind === 'star' ? g.stars.filter(Boolean).length : g.lanes.filter(Boolean).length) * 0.06);
          haptic('fpBump'); break;
        }
        case 'score': pop(f.x, f.y - 14, `+${fmt(f.pts)}`, f.big, f.big ? '#fff1b0' : '#ffe9a8'); break;
        case 'combo':
          vis.glow = Math.min(1, 0.35 + f.n / 14); audio.play('fpCombo', 1 + Math.min(f.n, 20) * 0.04); haptic(f.n >= 10 ? 'fpJackpot' : 'fpBig');
          shower(f.n >= 15 ? 60 : f.n >= 10 ? 42 : 24); vis.flash = Math.max(vis.flash, f.n >= 10 ? 0.8 : 0.45); break;
        case 'banner': showBanner(f.text, f.sub, f.tone); break;
        case 'multiplier': audio.play('fpMulti'); haptic('fpBig'); vis.flash = 0.5; shower(18); break;
        case 'ramp': if (f.lit) { audio.play('fpRamp'); haptic('fpBig'); burst(f.x, f.y, 18, 160, 2); } else { audio.play('fpRamp', 1.2); haptic('fpBig'); shower(30); } break;
        case 'secret': audio.play('fpJackpot'); haptic('fpJackpot'); burst(f.x, f.y, 26, 200, 1); shower(60); vis.flash = 1; break;
        case 'multiball': audio.play('fpMulti'); haptic('fpJackpot'); shower(40); vis.flash = 0.8; break;
        case 'launch': audio.play('fpLaunch', 0.8 + f.power * 0.5); haptic('fpBig'); hint.classList.remove('on'); firstLaunch = true; break;
        case 'drain': if (!f.multi) { audio.play('fpDrain'); haptic('fpFlip'); } vis.glow = 0; break;
        case 'nudge': break;
        case 'objective': audio.play('fpJackpot', 1.1); haptic('fpJackpot'); shower(34); break;
        case 'level': audio.play('fpJackpot', 1 + Math.min(g.level, 8) * 0.04); audio.play('fpMulti', 1.2); haptic('fpJackpot'); shower(50 + g.level * 6); vis.flash = 1; rend.retheme(); for (const b of g.bumpers) vis.bumper[b.id] = 1; break;
        case 'over': break;
      }
    };

    /* ----- boucle ----- */
    let drawFailed = false;
    const stats = { upd: 0, draw: 0, n: 0 };
    (window as unknown as { __fpStats?: typeof stats }).__fpStats = stats;
    let raf = 0, last = 0, paused = false, ended = false, firstLaunch = false, alive = true, charging = false, chargeT = 0, accEnd = 0;
    const loop = (ts: number): void => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0, (ts - last) / 1000)); last = ts;
      const t0 = performance.now();
      if (!paused) {
        if (charging && g.phase === 'ready') { chargeT += dt; vis.charge = chargeT < 0.2 ? 0 : Math.min(1, (chargeT - 0.2) / 0.8); } else if (g.phase !== 'ready') vis.charge = 0;
        let fx: Fx[] = [];
        try { fx = update(g, dt); } catch (e) { console.error('flipper update', e); }
        for (const f of fx) { try { onFx(f); } catch (e) { console.error('flipper fx', e); } }
        vis.t += dt;
        // éléments qui s'éteignent
        const dec = dt * 4.5;
        for (const b of g.bumpers) if (vis.bumper[b.id]) vis.bumper[b.id] = Math.max(0, vis.bumper[b.id] - dec);
        for (const s of ['l', 'r']) if (vis.sling[s]) vis.sling[s] = Math.max(0, vis.sling[s] - dt * 6);
        for (const id in vis.lit) vis.lit[id] = Math.max(0, vis.lit[id] - dt * 2.2);
        const target = g.combo >= 3 ? Math.min(1, g.combo / 12) : 0;
        vis.glow += (target - vis.glow) * Math.min(1, dt * (target > vis.glow ? 8 : 2.2));
        vis.flash = Math.max(0, vis.flash - dt * 1.8);
        vis.jx *= 0.6; vis.jy *= 0.6;
        // étincelles + scores
        for (let i = vis.sparks.length - 1; i >= 0; i--) { const s = vis.sparks[i]; s.life -= dt; if (s.life <= 0) { vis.sparks.splice(i, 1); continue; } s.vy += s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.985; }
        for (let i = vis.pops.length - 1; i >= 0; i--) { vis.pops[i].life -= dt; if (vis.pops[i].life <= 0) vis.pops.splice(i, 1); }
        // traînées
        for (const b of g.w.balls) {
          let tr = vis.trail.get(b.id); if (!tr) { tr = []; vis.trail.set(b.id, tr); }
          tr.push({ x: b.x, y: b.y }); if (tr.length > 9) tr.shift();
        }
        for (const id of [...vis.trail.keys()]) if (!g.w.balls.some((b) => b.id === id)) vis.trail.delete(id);
        if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) banner.classList.remove('on'); }
        paintHud(); paintScore(dt); if (g.level !== lastLvl || vis.t % 0.25 < dt) paintLevel();
        if (g.phase === 'ready' && !firstLaunch && !hint.classList.contains('on') && g.ballNo === 1) hint.classList.add('on');
        if (g.phase === 'over' && !ended) { ended = true; accEnd = 0; }
        if (ended) { accEnd += dt; if (accEnd > 1.1 && !endShown) void showEnd(); }
      }
      const t1 = performance.now();
      try { rend.draw(vis); } catch (e) { if (!drawFailed) { drawFailed = true; console.error('flipper draw', e); } }
      const t2 = performance.now();
      stats.upd += t1 - t0; stats.draw += t2 - t1; stats.n++;
    };

    /* ----- commandes ----- */
    const touches = new Map<number, 'L' | 'R' | 'P'>();
    const plungerZone = (clientX: number, clientY: number): boolean => {
      const r = canvas.getBoundingClientRect();
      const x = (clientX - r.left) / r.width, y = (clientY - r.top) / r.height;
      return x > 0.86 && y > 0.5;
    };
    const down = (e: PointerEvent): void => {
      if (paused || ended) return;
      e.preventDefault();
      try { stage.setPointerCapture(e.pointerId); } catch { /* ignoré */ }
      if (g.phase === 'ready' && plungerZone(e.clientX, e.clientY)) { touches.set(e.pointerId, 'P'); charging = true; chargeT = 0; haptic('fpFlip'); return; }
      const r = root.getBoundingClientRect();
      const side: 'L' | 'R' = e.clientX < r.left + r.width / 2 ? 'L' : 'R';
      touches.set(e.pointerId, side);
      press(g, side, true);
    };
    const up = (e: PointerEvent): void => {
      const k = touches.get(e.pointerId);
      if (!k) return;
      touches.delete(e.pointerId);
      if (k === 'P') {
        if (charging) {
          const power = chargeT < 0.2 ? 0.85 : 0.5 + 0.5 * Math.min(1, (chargeT - 0.2) / 0.8);
          charging = false; vis.charge = 0;
          launch(g, power);
        }
        return;
      }
      // un autre doigt tient encore ce côté ? le batteur reste levé
      for (const v of touches.values()) if (v === k) return;
      press(g, k, false);
    };
    const releaseAll = (): void => { touches.clear(); charging = false; vis.charge = 0; press(g, 'L', false); press(g, 'R', false); };
    stage.addEventListener('pointerdown', down);
    root.addEventListener('pointerdown', (e) => { if (e.target === root || e.target === sub || (e.target as HTMLElement).closest('.fp-sub')) down(e); });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    const stop = (e: Event): void => { e.preventDefault(); };
    for (const t of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu', 'dblclick']) root.addEventListener(t, stop, { passive: false });
    const onKey = (e: KeyboardEvent): void => {
      if (paused || ended) { if (e.key === 'Escape' && paused) resume(); return; }
      const side = e.key === 'ArrowLeft' || e.key === 'z' || e.key === 'q' ? 'L' : e.key === 'ArrowRight' || e.key === 'm' || e.key === '/' ? 'R' : null;
      if (e.key === ' ') { if (g.phase === 'ready') { if (e.type === 'keydown' && !e.repeat) { charging = true; chargeT = 0; } } e.preventDefault(); return; }
      if (e.key === 'Escape') { pause(); return; }
      if (side && !e.repeat) press(g, side, true);
    };
    const onKeyUp = (e: KeyboardEvent): void => {
      if (e.key === ' ' && charging) { const p = chargeT < 0.2 ? 0.85 : 0.5 + 0.5 * Math.min(1, (chargeT - 0.2) / 0.8); charging = false; vis.charge = 0; launch(g, p); return; }
      const side = e.key === 'ArrowLeft' || e.key === 'z' || e.key === 'q' ? 'L' : e.key === 'ArrowRight' || e.key === 'm' || e.key === '/' ? 'R' : null;
      if (side) press(g, side, false);
    };
    window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKeyUp);

    /* ----- pause ----- */
    let overlay: HTMLElement | null = null;
    function objectivesList(): HTMLElement {
      const fs = flipperState();
      return h('ul.fp-objs', ...OBJECTIVES.map((o) => h(`li${fs.done.includes(o.id) ? '.ok' : ''}`, h('span.fp-chk', fs.done.includes(o.id) ? '✓' : '○'), h('span', o.text))));
    }
    function pause(): void {
      if (paused || ended) return;
      paused = true; releaseAll();
      const fs = flipperState();
      overlay = h('div.fp-overlay',
        h('div.fp-card',
          h('h2', 'Pause'),
          h('p.fp-rec', `Record : ${fmt(fs.best)} · Parties : ${fs.games}`),
          objectivesList(),
          h('button.btn.fp-go', { on: { click: tap(() => resume()) } }, 'Reprendre'),
          h('button.btn.secondary', { on: { click: tap(() => quit()) } }, 'Quitter')));
      root.append(overlay);
    }
    function resume(): void { overlay?.remove(); overlay = null; paused = false; last = performance.now(); }
    back.addEventListener('click', tap(() => (ended ? quit() : paused ? resume() : pause())));
    pauseBtn.addEventListener('click', tap(() => (paused ? resume() : pause())));
    const onVis = (): void => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('blur', onVis);

    /* ----- fin de partie ----- */
    let endShown = false;
    async function showEnd(): Promise<void> {
      endShown = true;
      const fs = flipperState();
      const st = g.stats;
      const objs = [...g.doneObj];
      let payout: Payout;
      try {
        const host = (await import('../ui/rewards/host')).defaultHost();
        payout = settle(fs, todayKey(fs.day), g.score, st, objs, (id) => host.ownsCloth(id), g.level);
        const { grantGift } = await import('../ui/rewards/grant');
        const rewards = [
          ...(payout.coins ? [{ type: 'coins' as const, qty: payout.coins }] : []),
          ...(payout.energy ? [{ type: 'energy' as const, qty: payout.energy }] : []),
          ...(payout.diamonds ? [{ type: 'diamonds' as const, qty: payout.diamonds }] : []),
          ...(payout.cloth ? [{ type: 'cloth' as const, id: payout.cloth, qty: 1 }] : []),
        ];
        if (rewards.length) grantGift({ kind: 'event', rarity: 'rare', title: 'Flipper', rewards }, host);
        host.persist();
      } catch (e) {
        console.error('flipper end', e);
        payout = { coins: 0, energy: 0, diamonds: 0, cloth: null, lines: [], record: false, capped: false };
      }
      save.writeNow();
      audio.play(payout.record ? 'fpJackpot' : 'fpMulti'); haptic(payout.record ? 'fpJackpot' : 'fpBig');
      const big = h('b.fp-final', '0');
      const items = [
        payout.coins ? `+${payout.coins} pièces` : '', payout.energy ? `+${payout.energy} énergie` : '', payout.diamonds ? `+${payout.diamonds} diamants` : '', payout.cloth ? 'Barrette étoilée ✦' : '',
      ].filter(Boolean);
      const card = h('div.fp-card.end',
        h('h2', payout.record ? 'Nouveau record ♡' : 'Partie terminée'),
        big,
        h('p.fp-rec', `Record : ${fmt(fs.best)}`),
        h('div.fp-stats', h('span', `Niveau ${Math.min(g.level, MAX_LEVEL)}`), h('span', `Combo max ×${st.maxCombo}`), h('span', `Multiplicateur ×${st.maxMult}`), h('span', `${st.bumperHits} bumpers`)),
        ...(items.length ? [h('div.fp-gain', ...items.map((t) => h('span', t)))] : []),
        ...(payout.lines.length ? [h('ul.fp-lines', ...payout.lines.map((l) => h('li', l)))] : []),
        h('button.btn.fp-go', { on: { click: tap(() => replay()) } }, 'Rejouer'),
        h('button.btn.secondary', { on: { click: tap(() => quit()) } }, 'Quitter'));
      overlay = h('div.fp-overlay', card);
      root.append(overlay);
      // décompte du score
      const t0 = performance.now(), tot = g.score;
      const step = (now: number): void => { const p = Math.min(1, (now - t0) / 1100); big.textContent = fmt(Math.round(tot * (1 - Math.pow(1 - p, 3)))); if (p < 1 && alive) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }

    function replay(): void {
      overlay?.remove(); overlay = null;
      releaseAll();
      seed = (seed * 1664525 + 1013904223) | 0;
      g = newGame(seed);
      rend.setGame(g);
      vis.sparks.length = 0; vis.pops.length = 0; vis.trail.clear(); vis.glow = 0; vis.flash = 0;
      shownScore = 0; score.textContent = '0'; lastBalls = -1; lastMult = 0; lastObj = ''; lastLvl = -1;
      ended = false; endShown = false; paused = false; last = performance.now(); firstLaunch = true;
      banner.classList.remove('on');
    }

    function quit(): void {
      if (!alive) return;
      alive = false; cancelAnimationFrame(raf); ro.disconnect();
      if (phaserSlept) { try { game().loop.wake(); } catch { /* ignoré */ } }
      document.removeEventListener('visibilitychange', onVis); window.removeEventListener('blur', onVis);
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKeyUp);
      // partie abandonnée en cours : la progression (parties jouées, records) n'est comptée que si elle a eu un vrai score
      if (!endShown && g.phase !== 'ready' && g.score > 0) { try { const fs = flipperState(); fs.games++; fs.totalScore += Math.floor(g.score); if (g.score > fs.best) fs.best = Math.floor(g.score); save.save(); } catch { /* ignoré */ } }
      root.classList.add('leaving');
      window.setTimeout(() => root.remove(), 220);
      resolve();
    }

    paintHud();
    last = performance.now();
    raf = requestAnimationFrame(loop);
    (window as unknown as { __flipper?: () => FlipperGame }).__flipper = () => g;
  });
}
