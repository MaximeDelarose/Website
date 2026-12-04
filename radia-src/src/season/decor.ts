/** Décors DOM de l'accueil de Noël : sapin et cadeaux dessinés en SVG (palette RADIA : rose, lavande, or). */

const NS = 'http://www.w3.org/2000/svg';

function svgWrap(viewBox: string, html: string, cls: string): HTMLElement {
  const d = document.createElement('div');
  d.className = cls;
  d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `<svg xmlns="${NS}" viewBox="${viewBox}" focusable="false">${html}</svg>`;
  return d;
}

const TREE = `
<defs>
  <linearGradient id="xt1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCB9F"/><stop offset="1" stop-color="#4E9373"/></linearGradient>
  <linearGradient id="xt2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BC194"/><stop offset="1" stop-color="#3F8564"/></linearGradient>
  <radialGradient id="xtg"><stop offset="0" stop-color="#FFF3B8" stop-opacity=".95"/><stop offset="1" stop-color="#FFD479" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="40" cy="116" rx="26" ry="4" fill="rgba(60,40,90,.28)"/>
<circle cx="40" cy="10" r="18" fill="url(#xtg)" class="xglow"/>
<rect x="35" y="98" width="10" height="14" rx="2" fill="#9A6A4F" stroke="#5A3A33" stroke-width="1.6"/>
<path d="M40 14 L62 50 Q64 54 58 54 L22 54 Q16 54 18 50 Z" fill="url(#xt1)" stroke="#2F6B4F" stroke-width="2" stroke-linejoin="round"/>
<path d="M40 34 L68 76 Q71 81 64 81 L16 81 Q9 81 12 76 Z" fill="url(#xt2)" stroke="#2F6B4F" stroke-width="2" stroke-linejoin="round"/>
<path d="M40 56 L74 102 Q77 108 69 108 L11 108 Q3 108 6 102 Z" fill="url(#xt2)" stroke="#2F6B4F" stroke-width="2" stroke-linejoin="round"/>
<path d="M18 52 Q26 56 31 52 Q37 57 43 52 Q50 57 56 52 L60 52 L52 40 L28 40 Z" fill="#fff" opacity=".9"/>
<path d="M13 79 Q22 84 28 79 Q35 85 42 79 Q50 85 57 79 Q62 83 67 79 L60 66 L22 66 Z" fill="#fff" opacity=".88"/>
<path d="M8 106 Q18 111 26 106 Q34 112 42 106 Q52 112 60 106 Q66 109 72 106 L66 92 L16 92 Z" fill="#fff" opacity=".86"/>
<path d="M40 2 l3 7 7 .6 -5.4 4.6 1.7 7 -6.3 -3.8 -6.3 3.8 1.7 -7 -5.4 -4.6 7 -.6z" fill="#FFD36B" stroke="#C9962F" stroke-width="1.4" stroke-linejoin="round" class="xstar"/>
<g class="xbulbs">
  <circle cx="33" cy="44" r="3.2" fill="#FF7FA6"/><circle cx="47" cy="30" r="2.8" fill="#FFD479"/><circle cx="30" cy="68" r="3.4" fill="#9AD8FF"/>
  <circle cx="50" cy="63" r="3" fill="#FF7FA6"/><circle cx="41" cy="76" r="2.8" fill="#FFD479"/><circle cx="22" cy="96" r="3.4" fill="#C3A8FF"/>
  <circle cx="58" cy="94" r="3.2" fill="#FF7FA6"/><circle cx="40" cy="97" r="3" fill="#9AD8FF"/><circle cx="36" cy="26" r="2.4" fill="#C3A8FF"/>
</g>`;

const GIFTS = `
<ellipse cx="46" cy="64" rx="40" ry="4.5" fill="rgba(60,40,90,.28)"/>
<g stroke="#5A3A5A" stroke-width="1.8" stroke-linejoin="round">
  <rect x="4" y="30" width="34" height="32" rx="4" fill="#FFB3CB"/>
  <rect x="17" y="30" width="8" height="32" fill="#FFF1B0"/>
  <path d="M21 30 C 10 14, 4 28, 21 30 C 38 28, 32 14, 21 30 Z" fill="#FFD479"/>
  <rect x="40" y="38" width="28" height="24" rx="4" fill="#CDBDF4"/>
  <rect x="50" y="38" width="7" height="24" fill="#FFFFFF"/>
  <path d="M53.5 38 C 44 26, 40 36, 53.5 38 C 66 36, 63 26, 53.5 38 Z" fill="#FF9CBF"/>
  <rect x="62" y="44" width="24" height="18" rx="3.5" fill="#FFE29A"/>
  <rect x="71" y="44" width="6" height="18" fill="#FF8DB8"/>
  <path d="M74 44 C 66 34, 63 42, 74 44 C 85 42, 82 34, 74 44 Z" fill="#C3A8FF"/>
</g>
<path d="M6 32 Q14 29 20 33 Q26 29 36 32 L36 30 Q20 24 6 30Z" fill="#fff" opacity=".9"/>`;

/** Sapin lumineux : posé dans la marge gauche de l'illustration. */
export function xmasTree(): HTMLElement { return svgWrap('0 0 80 120', TREE, 'xmas-tree'); }
/** Pile de petits cadeaux : marge droite. */
export function xmasGifts(): HTMLElement { return svgWrap('0 0 92 70', GIFTS, 'xmas-gifts'); }
