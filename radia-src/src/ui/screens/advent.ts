/** Calendrier de l'Avent : 24 cases, ouverture avec la mise en scène « cadeau » du jeu (src/ui/rewards). */
import { h, tap } from '../dom';
import { ui } from '../ui';
import { save, reducedFx } from '../../core/app';
import { haptic } from '../../core/haptics';
import { adventInfo, syncServerTime, trustedNow } from '../../season/clock';
import { ADVENT, availableCount, boxState, openBox, openedCount } from '../../season/advent';
import { openGift } from '../rewards';
import '../styles/season.css';

const GIFT_COLORS: [string, string][] = [['#FFB3CB', '#FFF1B0'], ['#CDBDF4', '#FFFFFF'], ['#FFE29A', '#FF8DB8'], ['#BFE6D3', '#FFFFFF'], ['#9AD8FF', '#FFE29A']];

function giftSvg(n: number): string {
  const [a, b] = GIFT_COLORS[n % GIFT_COLORS.length];
  return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g stroke="#5A3A5A" stroke-width="2" stroke-linejoin="round"><rect x="6" y="20" width="36" height="22" rx="4" fill="${a}"/><rect x="21" y="20" width="6" height="22" fill="${b}"/><rect x="4" y="14" width="40" height="9" rx="3" fill="${a}"/><rect x="21" y="14" width="6" height="9" fill="${b}"/><path d="M24 14 C 14 2, 8 14, 24 14 C 40 14, 34 2, 24 14 Z" fill="${b}"/></g></svg>`;
}
const html = (sel: 'span.adv-gift', markup: string): HTMLElement => { const e = h(sel); e.innerHTML = markup; return e; };
const shortReward = (n: number): string => {
  const d = ADVENT[n - 1];
  const parts: string[] = [];
  for (const r of d.rewards) {
    if (r.type === 'coins') parts.push(`${r.qty} 🪙`);
    else if (r.type === 'diamonds') parts.push(`${r.qty} 💎`);
    else if (r.type === 'energy') parts.push(`${r.qty} ⚡`);
    else parts.push(r.type === 'cloth' ? '👗' : '🎄');
  }
  return parts.slice(0, 2).join(' ');
};

/** Nombre de cases à ouvrir aujourd'hui (pastille sur l'icône de l'accueil) — 0 si le calendrier n'est pas visible. */
export function adventBadge(): number {
  const t = trustedNow();
  const info = adventInfo(t.ms);
  if (!info.visible || !t.ok) return 0;
  return availableCount(save.data.fun.advent, info.year, info.unlocked);
}
export function adventVisible(): boolean { return adventInfo(trustedNow().ms).visible; }

export function openAdvent(): Promise<void> {
  return new Promise((resolve) => {
    const grid = h('div.adv-grid');
    const status = h('p.adv-status');
    const scr = h('div.bg-night.advent-screen.screen',
      ui.header('Calendrier de l\'Avent', () => close()),
      h('div.screen-body.adv-body', h('p.adv-intro', 'Une petite surprise par jour, du 1er au 24 décembre ♡'), status, grid));
    scr.style.zIndex = '48';
    ui.root.append(scr);
    if (reducedFx()) scr.classList.add('calm');
    let closed = false;

    const paint = (): void => {
      const t = trustedNow();
      const info = adventInfo(t.ms);
      const fun = save.data.fun;
      const done = openedCount(fun.advent, info.year);
      if (!t.ok) status.textContent = 'Connecte-toi à Internet un instant pour ouvrir ta case du jour ♡';
      else if (!info.visible) status.textContent = 'Le calendrier revient en décembre ♡';
      else {
        const av = availableCount(fun.advent, info.year, info.unlocked);
        status.textContent = av > 0 ? (av === 1 ? 'Une case t\'attend ♡' : `${av} cases t'attendent ♡`) : `${done} / 24 cases ouvertes · reviens demain ♡`;
      }
      grid.replaceChildren();
      for (let n = 1; n <= 24; n++) {
        const st = info.visible && t.ok ? boxState(fun.advent, info.year, n, info.unlocked) : (fun.advent[String(info.year)]?.opened.includes(n) ? 'opened' : 'locked');
        const b = h(`button.adv-box.${st}`, { 'aria-label': st === 'opened' ? `Case ${n}, ouverte` : st === 'available' ? `Case ${n}, à ouvrir` : `Case ${n}, bientôt`, style: `--i:${n}` },
          html('span.adv-gift', giftSvg(n)),
          h('b.adv-n', String(n)),
          st === 'opened' ? h('small.adv-r', shortReward(n)) : st === 'locked' ? h('small.adv-r', '🔒') : h('small.adv-r', 'À ouvrir'));
        if (st === 'opened') b.append(h('span.adv-tick', '✓'));
        b.addEventListener('click', tap(() => void onBox(n, st)));
        grid.append(b);
      }
    };

    async function onBox(n: number, st: string): Promise<void> {
      if (st === 'opened') { const d = ADVENT[n - 1]; ui.toast({ title: `Case ${n} déjà ouverte ♡`, sub: d.title, icon: 'info', ms: 2200 }); return; }
      if (st === 'locked') { ui.toast({ title: 'Pas encore…', sub: `La case ${n} s'ouvrira le ${n} décembre ♡`, icon: 'info', ms: 2400 }); return; }
      // re-vérification juste avant l'ouverture, avec une heure de confiance FRAÎCHE
      await syncServerTime();
      const t = trustedNow();
      const r = openBox(save.data.fun.advent, n, t.ms, t.ok);
      if (!r.ok) {
        paint();
        ui.toast({ title: r.reason === 'offline' ? 'Pas de connexion' : r.reason === 'already' ? 'Déjà ouverte ♡' : 'Pas encore…', sub: r.reason === 'offline' ? 'Reconnecte-toi un instant pour ouvrir ta case' : undefined, icon: 'info', ms: 2400 });
        return;
      }
      save.writeNow();
      haptic('select');
      const year = adventInfo(t.ms).year;
      await openGift({
        kind: 'event', rarity: r.day.rarity, title: `Case ${n} ♡`, subtitle: r.day.title, rewards: r.day.rewards.map((x) => ({ ...x })),
        message: r.day.note, key: `advent-${year}-${n}`,
      });
      save.save();
      if (!closed) paint();
    }

    paint();
    // l'heure de confiance se rafraîchit à l'ouverture, puis la grille se repeint
    void syncServerTime().then(() => { if (!closed) paint(); });
    function close(): void {
      closed = true;
      scr.classList.add('leaving');
      window.setTimeout(() => scr.remove(), 240);
      resolve();
    }
  });
}
