/** Saison de Noël : activation (période + réglage) et petites aides communes. */
import { inSeasonWindow, debugNow, trustedNow } from './clock';

/** Vrai pendant la période de fêtes (1er déc. → 6 janv., heure de Paris), si le réglage « Ambiance de saison » est actif. */
export function seasonActive(settingOn: boolean): boolean {
  if (!settingOn) return false;
  try {
    // forçage pour les essais : uniquement sur localhost
    if (debugNow() === null && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
      const f = localStorage.getItem('radia.debug.season');
      if (f === 'on') return true;
      if (f === 'off') return false;
    }
  } catch { /* ignore */ }
  return inSeasonWindow(trustedNow().ms);
}
