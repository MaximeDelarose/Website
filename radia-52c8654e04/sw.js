/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8v6bpo-5e2f4c11';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-JpBsBma2.js","assets/app-DYg2ikOG.js","assets/arrangeCare-C5VlXn43.js","assets/art-BM8YnseV.css","assets/art-DMp_yYo9.js","assets/art-JtCiv289.js","assets/art-ZNq7jHba.js","assets/badge-Cp0C1n4v.js","assets/board-CUF67YOC.js","assets/board-XtzwRxRo.css","assets/bouquet-D8HiWd6M.js","assets/braceletReveal-D4aCsfeT.js","assets/career-BKIGeyBP.css","assets/career-Dfqw2vNq.js","assets/careerGame-BJrG9TiQ.js","assets/casino-Ds7QZcap.js","assets/castle-09XQbrW4.js","assets/castle-BMvovhX-.css","assets/cat-BbVONyKs.js","assets/cat-DaPNr-Ui.css","assets/cat-Du5R8ig8.js","assets/chess-core-DDhsYLKr.js","assets/chocolate-D_Djuh4_.js","assets/chocolateBox-CTtUiAmL.js","assets/chocolaterie-CY1VVBJx.js","assets/chocolaterie-CuqfjcNM.css","assets/cinemaQuiz-CkpY9fOr.js","assets/common-BUgtMaEr.js","assets/creativeUi-BJYD7nCL.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-peV5kKFr.js","assets/decorTable-Bntdwy7U.js","assets/demo-CCnAs1On.js","assets/drawing-Bq6XWr53.js","assets/dressVerdict-Cf3Ew9l3.js","assets/dressing-Cxk83Tfw.js","assets/dressing-DRvvLtmc.css","assets/faceStudio-BPxnWk_9.js","assets/faceStudio-e8Y12Wa-.css","assets/family-CuPLbvQx.js","assets/family-gy-OT53v.css","assets/familyPick-CH97lkiO.js","assets/fans-BXo_QXE3.css","assets/fans-ySvJyjXb.js","assets/fashionThemes-DrqWrPDF.js","assets/finale-CpT9BbGU.js","assets/fireworksPhoto-CoGgXPsq.js","assets/frame-CXFE1a7-.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-CESVJ6T2.js","assets/gallery-CvzbnFDx.js","assets/garden-9zlcQ1M0.js","assets/garden-BU-NPUq-.js","assets/garden-C2FN2A8W.js","assets/garden-CJra5SG2.js","assets/garden-DazHrlMv.css","assets/giftArt-DJnVXQ_o.js","assets/guessMenu-iG-sUI4d.js","assets/harness-Ade6TfmT.js","assets/host-DAJURe07.js","assets/hub-DlYdDyqK.css","assets/hub-wWhoiEDX.js","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-BLO3T2TP.js","assets/index-BRWvVPWG.css","assets/index-BVFWiu1t.js","assets/index-Bq4E2rrz.js","assets/index-C0-ijUE4.js","assets/index-COJ4GiVe.css","assets/index-CmdPmYzh.css","assets/index-D1Y_cFTf.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-NiuR11I7.js","assets/index-a_h6AhcJ.js","assets/index-czrz3Tet.css","assets/kit-DNzEalFF.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-Dr6XmlEL.js","assets/memoryView-CxyTveiB.js","assets/menuPick-XaACMpOo.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-D2t2FK-M.js","assets/order-DAsAVibc.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-SqMufnxs.js","assets/photoBooth-BmG3S_UK.js","assets/photoShoot-B2OoOlyZ.js","assets/plumbing-1svi24Mt.js","assets/progressConsent-DjeE4EoO.js","assets/progressSync-Ds-eGQo6.js","assets/promiseCard-BqRK2SEg.js","assets/push-BKZwWygh.js","assets/render-CURyRuO6.js","assets/render-CmP0y-rA.js","assets/reveal-0QbxHt6L.js","assets/rhythmDance-COg9-FIR.js","assets/rng-LLIeWRGS.js","assets/runtime-CCRBEIHY.js","assets/scene-C28U2wSL.css","assets/scene-IB6aTnVN.js","assets/scene-MxKCHLbD.js","assets/scenes-CPICilQy.js","assets/session-iyyNdPEF.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-BkY8oWfP.js","assets/spaRelax-CtbT5xwv.js","assets/stats-bUx-outH.js","assets/statsConsent-BzEoSmF-.js","assets/store--bUwfenG.js","assets/store-D3PpIOiA.js","assets/styles-DDT62FZD.js","assets/thoughts-DS_G6Fal.js","assets/thoughts-lw9uL1wa.css","assets/tidy-w-pVImHd.js","assets/touchDiag-RF5UtyK5.js","assets/ui-BLXyzOJ0.js","assets/ui-BUDgAZri.js","assets/ui-BUJpOTLp.js","assets/ui-BXfsvJ4i.css","assets/ui-Bl6RCBOv.js","assets/ui-BurU-WAR.css","assets/ui-Chwx6QGs.js","assets/ui-D-iu0QsA.js","assets/ui-Eu6r_SQm.css","assets/ui-LYfqCMh9.js","assets/ui-U0WRbuCn.js","assets/ui-ndrw89bN.js","assets/view-BYogeLgf.js","assets/view-C5c_xCp7.css","assets/wardrobe-CKoy9zT1.js","assets/wires-C9GsQm-W.js","index.html","manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(
    // { cache: 'reload' } : on ignore le cache HTTP du navigateur, sinon une page d'accueil périmée (jusqu'à 10 min) pourrait être
    // rangée avec les fichiers de la nouvelle version.
    caches.open(CACHE).then((c) => c.addAll(['./', ...PRECACHE].map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('radia-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La page peut demander l'activation immédiate d'une version en attente (bouton « Mettre à jour »).
self.addEventListener('message', (e) => { if (e.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Informations de version : toujours le réseau, jamais de cache.
  if (url.pathname.endsWith('/version.json')) {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response('{}', { status: 503, headers: { 'content-type': 'application/json' } })));
    return;
  }
  // La page : réseau d'abord SANS cache HTTP (pour recevoir les mises à jour tout de suite), cache si hors ligne.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(url.href, { cache: 'no-store', credentials: 'same-origin' })
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match('./')))
    );
    return;
  }
  // Le reste (fichiers avec empreinte, musique) : cache d'abord.
  // Les requêtes partielles (Range) de l'audio passent directement au réseau
  // si le fichier n'est pas en cache.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit && !req.headers.has('range')) return hit;
      return fetch(req).then((res) => {
        if (res.ok && res.status === 200 && !req.headers.has('range')) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit || Response.error());
    })
  );
});

// ------------------------------------------------------------------ petites pensées quotidiennes (Web Push)
// Le message est affiché comme notification ; il est AUSSI rangé dans un cache à part (« rthoughts », jamais effacé par la mise à jour des
// versions) pour que l'application l'ajoute à « Petites pensées ♡ » à sa prochaine ouverture, même si la notification n'a pas été touchée.
// Aperçu de la notification : les pensées personnelles sont longues ; sur l'écran verrouillé on montre le début (coupé à un mot, « … »),
// le texte INTÉGRAL est rangé dans « Petites pensées ♡ » (ouvert en touchant la notification).
//#preview-start
function previewOf(t) {
  const s = String(t || '').replace(/\s+/g, ' ').trim();
  if (s.length <= 130) return s;
  const cut = s.slice(0, 118), sp = cut.lastIndexOf(' ');
  return (sp > 60 ? cut.slice(0, sp) : cut).replace(/[\s,;:.!?-]+$/, '') + ' …';
}
//#preview-end
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const full = String(d.body || 'Une petite pensée pour toi ♡').slice(0, 700);
  const body = previewOf(full);
  const at = Number(d.at) || Date.now();
  if (d.kind === 'news') {
    // annonce unique « nouveauté » : notification discrète, JAMAIS rangée dans « Petites pensées ♡ » ; le toucher ouvre l'invitation à partager la progression
    e.waitUntil(self.registration.showNotification(String(d.title || 'RADIA ♡').slice(0, 60), {
      body, icon: new URL('assets/icons/icon-192.png', self.registration.scope).href, badge: new URL('assets/icons/icon-192.png', self.registration.scope).href,
      tag: 'radia-news', data: { url: d.url || './?partage=1', kind: 'news', at },
    }));
    return;
  }
  e.waitUntil(Promise.all([
    self.registration.showNotification(String(d.title || 'RADIA ♡').slice(0, 60), {
      body,
      icon: new URL('assets/icons/icon-192.png', self.registration.scope).href,
      badge: new URL('assets/icons/icon-192.png', self.registration.scope).href,
      tag: 'radia-daily', // une seule notification quotidienne visible à la fois (pas d'empilement)
      data: { url: d.url || './?pensee=1', at },
    }),
    caches.open('rthoughts').then((c) => c.put('/__thought/' + at, new Response(JSON.stringify({ at, text: full, idx: typeof d.idx === 'number' ? d.idx : -1, test: !!d.test }), { headers: { 'content-type': 'application/json' } }))).catch(() => undefined),
  ]));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || './?pensee=1', self.registration.scope).href;
  const news = !!(e.notification.data && e.notification.data.kind === 'news');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ type: news ? 'radia-open-share' : 'radia-thought' }); return c.focus(); } }
    return self.clients.openWindow(target);
  }));
});

// L'abonnement peut être renouvelé par le système : on prévient l'application (elle se réabonne à sa prochaine ouverture).
self.addEventListener('pushsubscriptionchange', (e) => {
  e.waitUntil(self.clients.matchAll({ includeUncontrolled: true }).then((list) => list.forEach((c) => c.postMessage({ type: 'radia-push-changed' }))));
});
