import { describe, expect, it, beforeEach } from 'vitest';
import { adventInfo, inSeasonWindow, offsetFromHeader, parisKey, parisYmd, trustedNow, _resetClock, _setTrust } from '../src/season/clock';
import { ADVENT, availableCount, boxState, openBox, openedCount } from '../src/season/advent';
import { sanitizeAdvent, sanitizeFlipper } from '../src/season/state';
import { CLOTHES } from '../src/data/world/wardrobe';
import { furnitureOf } from '../src/data/world/furniture';
import { sanitizeFun, defaultFun } from '../src/save/fun';

const at = (s: string): number => Date.parse(s);

describe('dates à l\'heure de Paris', () => {
  it('passe au jour suivant à minuit heure de Paris (hiver UTC+1)', () => {
    expect(parisKey(at('2026-12-04T22:59:59Z'))).toBe('2026-12-04');
    expect(parisKey(at('2026-12-04T23:00:00Z'))).toBe('2026-12-05');
  });
  it('gère l\'heure d\'été (UTC+2)', () => {
    expect(parisKey(at('2026-06-30T21:59:59Z'))).toBe('2026-06-30');
    expect(parisKey(at('2026-06-30T22:00:00Z'))).toBe('2026-07-01');
  });
  it('fenêtre de saison : 1er décembre → 6 janvier', () => {
    expect(inSeasonWindow(at('2026-11-30T22:59:00Z'))).toBe(false);
    expect(inSeasonWindow(at('2026-11-30T23:00:00Z'))).toBe(true); // 1er déc. 00:00 à Paris
    expect(inSeasonWindow(at('2027-01-06T22:59:00Z'))).toBe(true);
    expect(inSeasonWindow(at('2027-01-06T23:00:00Z'))).toBe(false);
    expect(parisYmd(at('2026-12-24T12:00:00Z'))).toEqual({ y: 2026, m: 12, d: 24 });
  });
  it('cases débloquées : jour du mois jusqu\'au 24, puis toutes jusqu\'au 6 janvier', () => {
    expect(adventInfo(at('2026-11-30T12:00:00Z'))).toMatchObject({ visible: false, unlocked: 0 });
    expect(adventInfo(at('2026-12-01T12:00:00Z'))).toMatchObject({ visible: true, unlocked: 1, year: 2026 });
    expect(adventInfo(at('2026-12-24T12:00:00Z')).unlocked).toBe(24);
    expect(adventInfo(at('2026-12-28T12:00:00Z')).unlocked).toBe(24);
    expect(adventInfo(at('2027-01-03T12:00:00Z'))).toMatchObject({ visible: true, unlocked: 24, year: 2026 });
    expect(adventInfo(at('2027-01-07T12:00:00Z')).visible).toBe(false);
  });
});

describe('heure de confiance', () => {
  beforeEach(() => _resetClock());
  it('lit l\'en-tête Date du serveur', () => {
    const t = offsetFromHeader('Fri, 04 Dec 2026 10:00:00 GMT', 1000, 1100);
    expect(t).not.toBeNull();
    expect(t!.server).toBe(at('2026-12-04T10:00:00Z') + 500);
    expect(offsetFromHeader(null, 0, 1)).toBeNull();
    expect(offsetFromHeader('pas une date', 0, 1)).toBeNull();
  });
  it('changer l\'horloge du téléphone ne change pas l\'heure de confiance', () => {
    const real = at('2026-12-04T10:00:00Z');
    _setTrust({ server: real, device: real }); // téléphone à l'heure
    expect(trustedNow(real + 60_000).ms).toBe(real + 60_000);
    // le téléphone avance de 10 jours : l'écart au dernier point de confiance dépasse 36 h hors ligne → plus garanti
    const fwd = trustedNow(real + 10 * 86400_000);
    expect(fwd.ok).toBe(false);
    // le téléphone recule : refus
    expect(trustedNow(real - 3600_000).ok).toBe(false);
  });
  it('décalage de téléphone : l\'heure de confiance reste celle du serveur', () => {
    const real = at('2026-12-04T10:00:00Z');
    // téléphone en avance de 3 jours au moment de la synchronisation
    _setTrust({ server: real, device: real + 3 * 86400_000 });
    expect(trustedNow(real + 3 * 86400_000 + 5000).ms).toBe(real + 5000);
  });
  it('sans aucun point de confiance : pas de garantie', () => { expect(trustedNow(Date.now()).ok).toBe(false); });
});

describe('ouverture des cases', () => {
  it('24 cases avec récompenses non vides, objets connus', () => {
    expect(ADVENT).toHaveLength(24);
    ADVENT.forEach((d, i) => {
      expect(d.n).toBe(i + 1);
      expect(d.rewards.length).toBeGreaterThan(0);
      for (const r of d.rewards) {
        if (r.type === 'cloth') expect(CLOTHES[r.id as keyof typeof CLOTHES], `cloth ${r.id}`).toBeTruthy();
        if (r.type === 'furniture') expect(furnitureOf(r.id!), `furniture ${r.id}`).toBeTruthy();
        expect(r.qty).toBeGreaterThan(0);
      }
    });
  });
  it('une case ne s\'ouvre qu\'une fois, jamais dans le futur', () => {
    const st = sanitizeAdvent({});
    const now = at('2026-12-05T12:00:00Z');
    expect(openBox(st, 6, now, true)).toEqual({ ok: false, reason: 'locked' });
    const r = openBox(st, 5, now, true);
    expect(r.ok).toBe(true);
    expect(openBox(st, 5, now, true)).toEqual({ ok: false, reason: 'already' });
    expect(openedCount(st, 2026)).toBe(1);
    expect(boxState(st, 2026, 5, 5)).toBe('opened');
    expect(boxState(st, 2026, 3, 5)).toBe('available'); // rattrapage d'une case manquée
    expect(availableCount(st, 2026, 5)).toBe(4);
  });
  it('refuse hors ligne sans heure de confiance, hors période et numéros invalides', () => {
    const st = sanitizeAdvent({});
    expect(openBox(st, 1, at('2026-12-05T12:00:00Z'), false)).toEqual({ ok: false, reason: 'offline' });
    expect(openBox(st, 1, at('2026-10-05T12:00:00Z'), true)).toEqual({ ok: false, reason: 'locked' });
    expect(openBox(st, 0, at('2026-12-05T12:00:00Z'), true)).toEqual({ ok: false, reason: 'range' });
    expect(openBox(st, 25, at('2026-12-05T12:00:00Z'), true)).toEqual({ ok: false, reason: 'range' });
  });
  it('changer l\'heure du téléphone ne permet pas d\'ouvrir plusieurs cases futures', () => {
    const st = sanitizeAdvent({});
    const real = at('2026-12-02T12:00:00Z');
    _resetClock(); _setTrust({ server: real, device: real + 20 * 86400_000 }); // téléphone avancé de 20 jours
    const t = trustedNow(real + 20 * 86400_000 + 1000);
    expect(t.ok).toBe(true);
    let opened = 0;
    for (let n = 1; n <= 24; n++) if (openBox(st, n, t.ms, t.ok).ok) opened++;
    expect(opened).toBe(2); // seulement les cases 1 et 2 : on est le 2 décembre
    _resetClock();
  });
  it('la sauvegarde nettoie les données douteuses sans rien perdre', () => {
    const s = sanitizeAdvent({ '2026': { opened: [3, 3, 'x', 99, 0, 7], at: 5 }, abc: { opened: [1] }, '2025': 'x' });
    expect(s['2026'].opened).toEqual([3, 7]);
    expect(Object.keys(s)).toEqual(['2026']);
    const f = sanitizeFun({ advent: { '2026': { opened: [1, 2] } }, flipper: { best: 1234, done: ['a'] } });
    expect(f.advent['2026'].opened).toEqual([1, 2]);
    expect(f.flipper.best).toBe(1234);
    expect(defaultFun().advent).toEqual({});
    expect(sanitizeFlipper(null).best).toBe(0);
  });
});
