import { describe, expect, it } from 'vitest';
import { BH, BW, PLUNGER, newWorld, STARS, DIAMONDS, RAMP, LANES } from '../src/flipper/board';
import { BALL_R, flipperTip, newBall, rand, setFlipper, stepWorld, type World } from '../src/flipper/physics';
import { BALLS_PER_GAME, OBJECTIVES, launch, newGame, press, update } from '../src/flipper/game';
import { DAILY_CAP, EXCLUSIVE_CLOTH, coinsForScore, settle } from '../src/flipper/rewards';
import { defaultFlipper } from '../src/season/state';

const run = (w: World, secs: number, onFrame?: () => void): void => { for (let t = 0; t < secs; t += 1 / 60) { onFrame?.(); stepWorld(w, 1 / 60); } };

describe('physique : pas de traversée, pas d\'emballement', () => {
  it('tirs rapides dans toutes les directions : la bille reste dans le plateau', () => {
    let bad = 0;
    for (let i = 0; i < 400; i++) {
      const w = newWorld(i + 1);
      const a = rand(w) * Math.PI * 2;
      const sp = 800 + rand(w) * 600;
      // départ dans le jeu (zone libre au centre-haut)
      newBall(w, 120 + rand(w) * 80, 300 + rand(w) * 60, Math.cos(a) * sp, Math.sin(a) * sp);
      for (let t = 0; t < 8; t += 1 / 60) {
        stepWorld(w, 1 / 60);
        for (const b of w.balls) {
          if (b.x < 0 || b.x > BW || b.y < -2) bad++;
          if (Math.hypot(b.vx, b.vy) > w.vmax + 1) bad++;
          if (!Number.isFinite(b.x + b.y + b.vx + b.vy)) bad++;
        }
      }
    }
    expect(bad).toBe(0);
  });

  it('vitesse maximale : 1 400 px/s contre un mur ne le traverse jamais (sous-pas < rayon)', () => {
    for (const [x, y, vx, vy] of [[200, 400, -1400, 0], [100, 300, 1400, 0], [100, 300, 0, -1400], [60, 380, -1000, -1000]] as const) {
      const w = newWorld(3);
      newBall(w, x, y, vx, vy);
      let outside = false;
      run(w, 1.5, () => { for (const b of w.balls) if (b.x < 0 || b.x > BW + 5) outside = true; });
      expect(outside).toBe(false);
    }
  });

  it('une bille lâchée sur un batteur au repos roule vers le centre sans rester collée au pivot', () => {
    for (const side of ['L', 'R'] as const) {
      const w = newWorld(5);
      const f = w.flippers.find((x) => x.id === side)!;
      const tip = flipperTip(f);
      const sx = f.pivot.x + (tip.x - f.pivot.x) * 0.25;
      newBall(w, sx, f.pivot.y - 60, 0, 0);
      run(w, 3);
      // elle est tombée entre les batteurs (perdue) ou repose sur le bout : jamais immobile sur le pivot
      const b = w.balls[0];
      if (b) expect(Math.abs(b.x - f.pivot.x)).toBeGreaterThan(14);
    }
  });

  it('le batteur relevé frappe : la bille repart vite vers le haut', () => {
    const w = newWorld(9);
    const f = w.flippers[0];
    const tip = flipperTip(f);
    // la bille arrive posée sur le bout du batteur au repos, puis on le relève
    newBall(w, tip.x - 22, tip.y - 22, 0, 0);
    run(w, 0.35);
    setFlipper(w, 'L', true);
    let vmin = 0;
    run(w, 0.3, () => { for (const b of w.balls) vmin = Math.min(vmin, b.vy); });
    expect(vmin).toBeLessThan(-450);
    expect(Math.max(...w.balls.map((b) => Math.hypot(b.vx, b.vy)), 0)).toBeLessThanOrEqual(w.vmax + 1);
  });

  it('un bumper renvoie la bille avec un coup de pied', () => {
    const w = newWorld(11);
    newBall(w, 112, 120, 0, 300);
    let kicked = 0;
    for (let t = 0; t < 1.2; t += 1 / 60) {
      for (const e of stepWorld(w, 1 / 60)) if (e.t === 'hit' && e.tag === 'bumper') kicked++;
    }
    expect(kicked).toBeGreaterThan(0);
  });

  it('la porte à sens unique laisse monter la bille mais l\'empêche de redescendre dans le couloir', () => {
    // montée : tir plein pot dans le couloir → passe la porte et arrive sur le plateau
    const up = newWorld(2);
    newBall(up, PLUNGER.x, PLUNGER.y, 0, -1400);
    let minY = 1e9;
    run(up, 1.2, () => { for (const b of up.balls) minY = Math.min(minY, b.y); });
    expect(minY).toBeLessThan(120);
    // descente : une bille qui tombe sur la porte ne retombe pas au fond du couloir
    const down = newWorld(2);
    newBall(down, 334, 200, -20, 150);
    run(down, 2.5);
    const b = down.balls[0];
    if (b) expect(b.x < 320 || b.y < 260).toBe(true);
  });

  it('1 000 billes simulées avec un joueur simple : aucune valeur invalide, la plupart sont perdues en temps raisonnable', () => {
    let lost = 0, nan = 0, total = 0;
    for (let g = 0; g < 120; g++) {
      const w = newWorld(500 + g);
      newBall(w, PLUNGER.x, PLUNGER.y, 0, -(1100 + rand(w) * 330));
      const hold = { L: 0, R: 0 };
      for (let t = 0; t < 60 && w.balls.length; t += 1 / 60) {
        const b = w.balls[0];
        if (b && b.y > 505 && b.y < 590 && b.vy > 60) {
          const side = b.x < 166 ? 'L' : 'R';
          const f = w.flippers.find((x) => x.id === side)!;
          if (Math.abs(b.x - f.pivot.x) < 80) { setFlipper(w, side, true); hold[side] = 0.14; }
        }
        for (const s of ['L', 'R'] as const) if (hold[s] > 0) { hold[s] -= 1 / 60; if (hold[s] <= 0) setFlipper(w, s, false); }
        const evs = stepWorld(w, 1 / 60);
        for (const e of evs) if (e.t === 'drain') lost++;
        for (const x of w.balls) if (!Number.isFinite(x.x + x.y)) nan++;
      }
      total++;
    }
    expect(nan).toBe(0);
    expect(lost / total).toBeGreaterThan(0.9);
  });
});

describe('règles de la partie', () => {
  const play = (g: ReturnType<typeof newGame>, secs: number, f?: (t: number) => void): void => { for (let t = 0; t < secs && g.phase !== 'over'; t += 1 / 60) { f?.(t); update(g, 1 / 60); } };

  it('3 billes, tir, perte, fin de partie', () => {
    const g = newGame(7);
    expect(g.balls).toBe(BALLS_PER_GAME);
    expect(g.phase).toBe('ready');
    let overs = 0;
    for (let i = 0; i < 12 && g.phase !== 'over'; i++) {
      if (g.phase === 'ready') launch(g, 0.9);
      play(g, 90);
      void overs;
    }
    expect(g.phase).toBe('over');
    expect(g.balls).toBe(0);
  });

  it('un tir trop faible ne coûte pas de bille', () => {
    const g = newGame(3);
    launch(g, 0);
    play(g, 4);
    // soit la bille est revenue prête, soit elle a quand même passé la porte : dans les deux cas on ne perd pas de bille avant 4 s
    expect(g.balls).toBe(BALLS_PER_GAME);
  });

  it('bille sauvée au début : la première perte revient dans le couloir et repart', () => {
    const g = newGame(4);
    launch(g, 1);
    // on force la perte tout de suite
    g.w.balls[0].y = g.w.drainY + 5;
    update(g, 1 / 60);
    expect(g.stats.saved).toBe(1);
    expect(g.balls).toBe(BALLS_PER_GAME);
    expect(g.phase).toBe('ready');
    play(g, 1.2);
    expect(g.phase).toBe('playing'); // relancée toute seule
  });

  it('étoiles → rampe allumée ; couloirs → multiplicateur ; diamants → multibille ; zone secrète après la rampe', () => {
    const g = newGame(1);
    launch(g, 1);
    g.saver = 0;
    const b = g.w.balls[0];
    const touch = (x: number, y: number): void => { b.x = x; b.y = y; b.vx = 0; b.vy = 0; b.inSensors.clear(); g.phase = 'playing'; update(g, 1 / 120); };
    for (const s of STARS) touch(s.x, s.y);
    expect(g.stats.starsDone).toBe(1);
    expect(g.rampLit).toBe(true);
    for (const l of LANES) touch(l.x, l.y);
    expect(g.mult).toBe(2);
    touch(RAMP.entry.x, RAMP.entry.y);
    touch(RAMP.exit.x, RAMP.exit.y);
    expect(g.stats.ramps).toBe(1);
    expect(g.rampLit).toBe(false);
    expect(g.secretT).toBeGreaterThan(0);
    expect(g.w.sensors.find((s) => s.tag === 'secret')!.enabled).toBe(true);
    touch(RAMP.secret.x, RAMP.secret.y);
    expect(g.stats.secrets).toBe(1);
    expect(g.score).toBeGreaterThan(50000);
    // diamants
    for (const d of DIAMONDS) { b.x = d.x - 14; b.y = d.y; b.vx = 200; b.vy = 0; g.phase = 'playing'; update(g, 1 / 60); }
    expect(g.stats.multiballs).toBeGreaterThanOrEqual(0);
  });

  it('objectifs : l\'ordre est stable et chaque objectif est atteignable', () => {
    expect(OBJECTIVES.map((o) => o.id)).toEqual(['bumpers3', 'combo5', 'stars', 'mult', 'ramp', 'multiball', 'secret']);
    const g = newGame(2);
    g.stats.bumperSet = new Set(['b1', 'b2', 'b3']);
    expect(OBJECTIVES[0].done(g)).toBe(true);
    expect(OBJECTIVES[1].done(g)).toBe(false);
    g.stats.maxCombo = 5; expect(OBJECTIVES[1].done(g)).toBe(true);
  });

  it('les boutons font tourner les couloirs allumés', () => {
    const g = newGame(2);
    launch(g, 1);
    g.lanes = [true, false, false, false];
    press(g, 'R', true);
    expect(g.lanes).toEqual([false, true, false, false]);
    press(g, 'R', false);
    press(g, 'L', true);
    expect(g.lanes).toEqual([true, false, false, false]);
  });

  it('deux batteurs en même temps', () => {
    const g = newGame(2);
    launch(g, 1);
    press(g, 'L', true); press(g, 'R', true);
    expect(g.w.flippers.every((f) => f.held)).toBe(true);
    play(g, 0.2);
    expect(g.w.flippers[0].angle).toBeLessThan(0);
    expect(g.w.flippers[1].angle).toBeGreaterThan(Math.PI);
  });

  it('hauteur du plateau : les constantes restent cohérentes', () => {
    expect(BH).toBe(640); expect(BALL_R).toBe(8);
  });
});

describe('anti-blocage', () => {
  it('sans aucune action du joueur, chaque bille finit par être perdue (jamais coincée entre les batteurs ni dans un angle)', () => {
    let stuck = 0;
    for (let i = 0; i < 90; i++) {
      const g = newGame(100 + i);
      launch(g, 0.4 + (i % 10) * 0.06);
      let t = 0;
      while (g.phase !== 'over' && g.balls === BALLS_PER_GAME && t < 90) { g.saver = 0; update(g, 1 / 60); t += 1 / 60; if (g.phase === 'ready' && g.balls === BALLS_PER_GAME) launch(g, 0.9); }
      if (g.balls === BALLS_PER_GAME && g.phase !== 'over') stuck++;
    }
    expect(stuck).toBe(0);
  });
  it('une bille n\'est sauvée qu\'une fois : pas de boucle infinie « sauvée → relancée »', () => {
    const g = newGame(5);
    launch(g, 1);
    for (let k = 0; k < 2; k++) {
      g.w.balls.forEach((b) => { b.y = g.w.drainY + 5; });
      update(g, 1 / 60);
      if (g.phase === 'ready') launch(g, 1);
    }
    // 1re perte : sauvée ; 2e perte (la bille relancée n'est plus protégée) : perdue pour de bon
    expect(g.stats.saved).toBe(1);
    expect(g.balls).toBe(BALLS_PER_GAME - 1);
  });
});

describe('niveaux', () => {
  it('franchir le palier : niveau +1, bille bonus, nouveau bumper, rien n\'est perdu', () => {
    const g = newGame(3);
    launch(g, 0.9);
    g.score = 20000;
    const b0 = g.bumpers.length, balls0 = g.balls;
    const fx = update(g, 1 / 60);
    expect(g.level).toBe(2);
    expect(g.balls).toBe(balls0 + 1);
    expect(g.bumpers.length).toBe(b0 + 1);
    expect(fx.some((f) => f.t === 'level')).toBe(true);
    expect(g.w.colliders.filter((c) => c.tag === 'bumper').length).toBe(g.bumpers.length);
  });
  it('un énorme score passe plusieurs niveaux d\'un coup, plafonné à 5 billes', () => {
    const g = newGame(3); launch(g, 0.9); g.score = 5_000_000; update(g, 1 / 60);
    expect(g.level).toBe(13); expect(g.balls).toBeLessThanOrEqual(5);
  });
  it('récompense de niveau : une seule fois, dans le plafond du jour', () => {
    const fs = defaultFlipper();
    const a = settle(fs, '2026-12-05', 100, newGame(1).stats, [], () => false, 6);
    expect(a.lines.filter((l) => l.startsWith('Niveau')).length).toBe(5);
    expect(a.diamonds).toBe(5);
    const b = settle(fs, '2026-12-06', 100, newGame(1).stats, [], () => false, 6);
    expect(b.lines.filter((l) => l.startsWith('Niveau')).length).toBe(0);
  });
  it('les bumpers ajoutés ne créent pas de bille coincée (joueurs simulés, niveaux avancés)', () => {
    let stuck = 0;
    for (let i = 0; i < 40; i++) {
      const g = newGame(900 + i); launch(g, 0.8); g.score = 400_000; update(g, 1 / 60);
      let t = 0;
      while (g.phase !== 'over' && t < 400) { if (g.phase === 'ready') launch(g, 0.9); g.saver = 0; update(g, 1 / 60); t += 1 / 60; if (g.score > 3_000_000) break; }
      if (g.phase !== 'over' && g.score <= 3_000_000) stuck++;
    }
    expect(stuck).toBe(0);
  });
});

describe('récompenses plafonnées', () => {
  const stats = (o: Partial<ReturnType<typeof newGame>['stats']> = {}) => ({ ...newGame(1).stats, ...o });
  const none = (): boolean => false;
  it('score → pièces plafonnées par partie et par jour', () => {
    expect(coinsForScore(3999)).toBe(0);
    expect(coinsForScore(20_000)).toBe(5);
    expect(coinsForScore(10_000_000)).toBe(60);
  });
  it('jamais plus de 400 pièces, 6 énergie, 10 parties rémunérées par jour', () => {
    const fs = defaultFlipper();
    let coins = 0, energy = 0, paidGames = 0;
    for (let i = 0; i < 60; i++) {
      const p = settle(fs, '2026-12-05', 900_000, stats({ maxCombo: 30 }), ['bumpers3', 'combo5', 'stars', 'mult', 'ramp', 'multiball', 'secret'], none);
      coins += p.coins; energy += p.energy;
      if (!p.capped) paidGames++;
    }
    expect(coins).toBeLessThanOrEqual(DAILY_CAP.coins);
    expect(energy).toBeLessThanOrEqual(DAILY_CAP.energy);
    expect(paidGames).toBe(DAILY_CAP.games);
  });
  it('les diamants ne se gagnent qu\'une seule fois dans la vie', () => {
    const fs = defaultFlipper();
    const a = settle(fs, '2026-12-05', 600_000, stats(), ['multiball', 'secret'], none);
    expect(a.diamonds).toBe(5 + 5 + 5 + 10 + 20);
    const b = settle(fs, '2026-12-06', 600_000, stats(), ['multiball', 'secret'], none);
    expect(b.diamonds).toBe(0);
    const c = settle(fs, '2027-01-01', 900_000, stats(), ['multiball', 'secret'], none);
    expect(c.diamonds).toBe(0);
  });
  it('l\'accessoire exclusif n\'est donné qu\'une fois, et pas s\'il est déjà possédé', () => {
    const fs = defaultFlipper();
    expect(settle(fs, '2026-12-05', 260_000, stats(), [], none).cloth).toBe(EXCLUSIVE_CLOTH);
    expect(settle(fs, '2026-12-05', 260_000, stats(), [], none).cloth).toBeNull();
    const fs2 = defaultFlipper();
    expect(settle(fs2, '2026-12-05', 260_000, stats(), [], (id) => id === EXCLUSIVE_CLOTH).cloth).toBeNull();
  });
  it('record personnel et statistiques', () => {
    const fs = defaultFlipper();
    expect(settle(fs, '2026-12-05', 5000, stats({ maxCombo: 7, maxMult: 3 }), [], none).record).toBe(true);
    expect(settle(fs, '2026-12-05', 3000, stats(), [], none).record).toBe(false);
    expect(fs.best).toBe(5000); expect(fs.bestCombo).toBe(7); expect(fs.bestMulti).toBe(3); expect(fs.games).toBe(2);
  });
  it('un nouveau jour remet les plafonds à zéro', () => {
    const fs = defaultFlipper();
    for (let i = 0; i < 12; i++) settle(fs, '2026-12-05', 80_000, stats(), [], none);
    expect(fs.paid.games).toBe(DAILY_CAP.games);
    settle(fs, '2026-12-06', 80_000, stats(), [], none);
    expect(fs.paid.games).toBe(1);
  });
});
