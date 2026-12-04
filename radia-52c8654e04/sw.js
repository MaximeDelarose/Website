/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8sah8l-fe3f38c0';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-B_cV4aHp.js","assets/app-BGJAQzjT.js","assets/arrangeCare-BZLY5nWs.js","assets/art-BM8YnseV.css","assets/art-Bis6g__J.js","assets/art-COIjRShl.js","assets/art-CP7_IDKR.js","assets/badge-Bf9eHiF-.js","assets/board-6UAlMmWr.js","assets/board-XtzwRxRo.css","assets/bouquet-D1tjBqCu.js","assets/braceletReveal-CBPIG02v.js","assets/career-BKIGeyBP.css","assets/career-BSNbLYN5.js","assets/careerGame-CdvfgAtg.js","assets/casino-CfyVzqF2.js","assets/castle-BMvovhX-.css","assets/castle-BQm56dYs.js","assets/cat-4_hMcSy4.js","assets/cat-D2XXi8mw.js","assets/cat-DaPNr-Ui.css","assets/chess-core-DDhsYLKr.js","assets/chocolate-DXlDMVr_.js","assets/chocolateBox-CVlUdMyM.js","assets/chocolaterie-CuqfjcNM.css","assets/chocolaterie-vR37wxR2.js","assets/cinemaQuiz-DHw7KBL5.js","assets/common-BJye_XCk.js","assets/creativeUi-ByPTjyvk.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-DD4A-hkX.js","assets/decorTable-B7Q2tNLa.js","assets/demo-CCnAs1On.js","assets/drawing-D99QyWUl.js","assets/dressVerdict-CvdBt2Kp.js","assets/dressing-DRvvLtmc.css","assets/dressing-DTdwiLhZ.js","assets/faceStudio-DHtPTyos.js","assets/faceStudio-e8Y12Wa-.css","assets/family-TbLlYk9T.js","assets/family-gy-OT53v.css","assets/familyPick-DqDoyITk.js","assets/fans-BXo_QXE3.css","assets/fans-lrYV-Ej7.js","assets/fashionThemes-Dgi9z0Jw.js","assets/finale-sakLvcAh.js","assets/fireworksPhoto-D2C6n9xg.js","assets/frame-FB1PiZQ0.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-ErCRAN17.js","assets/gallery-71rMsf9W.js","assets/garden-B-qw6Zgg.js","assets/garden-BR4jHiO1.js","assets/garden-DazHrlMv.css","assets/garden-DyUMf8Wb.js","assets/garden-UBKNQ2fm.js","assets/giftArt-C5KPDomo.js","assets/guessMenu-CPqlXgyi.js","assets/harness-QI3LbGCK.js","assets/host--a1zJeCD.js","assets/hub-Ce9U7dPJ.js","assets/hub-DlYdDyqK.css","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-BRWvVPWG.css","assets/index-BYOo3aSt.js","assets/index-Bfj0EndF.js","assets/index-COJ4GiVe.css","assets/index-Cdl_06ss.js","assets/index-CeuPFdqI.js","assets/index-CmdPmYzh.css","assets/index-DQ1GjdI5.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-Dyjfjcib.js","assets/index-czrz3Tet.css","assets/index-i9SK75zl.js","assets/kit-BfVRXwgr.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-C3QexG7p.js","assets/memoryView-DVfUrFfh.js","assets/menuPick-CCT9QoMj.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-Cdl31Vly.js","assets/order-DvewlcGn.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-hYmrBJL0.js","assets/photoBooth-Cg8WSDsU.js","assets/photoShoot-28SW2Cis.js","assets/plumbing-QUBw2fEk.js","assets/progressConsent-pK8wUbpu.js","assets/progressSync-B6hPTQo6.js","assets/promiseCard-DmNXeAO1.js","assets/push-DuJ-nk6S.js","assets/render-DGzrhUCW.js","assets/render-DkbhxKlm.js","assets/reveal-D7Ns0tbn.js","assets/rhythmDance-Bf1NjHnb.js","assets/rng-LLIeWRGS.js","assets/runtime-ClRbCI8R.js","assets/scene-BZi5-D5u.js","assets/scene-C28U2wSL.css","assets/scene-DJ6fb0UD.js","assets/scenes-IGRbUTw7.js","assets/session--cDDXIWm.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-D_tmOtAM.js","assets/spaRelax-B1M5tYcr.js","assets/stats-BBPVz1tw.js","assets/statsConsent-DjpBKchB.js","assets/store-Bxb-TsKC.js","assets/store-Cfsi33yq.js","assets/styles-DDT62FZD.js","assets/thoughts-D1yfimt7.js","assets/thoughts-lw9uL1wa.css","assets/tidy-D__VNa4N.js","assets/touchDiag-D5fIfpxj.js","assets/ui-BTolKCOl.js","assets/ui-BXfsvJ4i.css","assets/ui-BurU-WAR.css","assets/ui-C8H6hywI.css","assets/ui-CS6WSbOr.js","assets/ui-CSjPnk0Q.js","assets/ui-Ck5qEDTr.js","assets/ui-Clm6NW8V.js","assets/ui-DZCbu9yG.js","assets/ui-LQLHcUKX.js","assets/ui-ZTkgnxiN.js","assets/ui-jhYTewAy.js","assets/view-C5c_xCp7.css","assets/view-Xg8UvXe2.js","assets/wardrobe-DUN7JDjY.js","assets/wires-D1db9XC1.js","index.html","manifest.webmanifest"];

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
