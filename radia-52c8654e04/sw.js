/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8u0aqf-bbcc213b';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-_n4uGSdt.js","assets/app-DHTNqdES.js","assets/arrangeCare-CAjoKfvX.js","assets/art-BM8YnseV.css","assets/art-CS8d_K2j.js","assets/art-CtW1oKka.js","assets/art-rWrsbSEd.js","assets/badge-DEMudpqY.js","assets/board-CqQ3j8uV.js","assets/board-XtzwRxRo.css","assets/bouquet-BLj2g9Vi.js","assets/braceletReveal-Bzu7T7u7.js","assets/career-BKIGeyBP.css","assets/career-OCdz_-bY.js","assets/careerGame-Cquk8-b6.js","assets/casino-C8ZDXuNN.js","assets/castle-BMvovhX-.css","assets/castle-gV7HEOwd.js","assets/cat-BFvnE6Xc.js","assets/cat-CRoJ5T9a.js","assets/cat-DaPNr-Ui.css","assets/chess-core-DDhsYLKr.js","assets/chocolate-WNN4X94z.js","assets/chocolateBox-DXTGS5fm.js","assets/chocolaterie-CuqfjcNM.css","assets/chocolaterie-DsPYOtzq.js","assets/cinemaQuiz-uw7eR8W5.js","assets/common-D1PYwAM-.js","assets/creativeUi-Cn_S4LJe.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-DSeKSm36.js","assets/decorTable-y4MoK0iD.js","assets/demo-CCnAs1On.js","assets/drawing-CytwiXlg.js","assets/dressVerdict-CH7XmVKM.js","assets/dressing-DRvvLtmc.css","assets/dressing-MoS-PjvQ.js","assets/faceStudio-BAQYDHDa.js","assets/faceStudio-e8Y12Wa-.css","assets/family-XLCXzIIT.js","assets/family-gy-OT53v.css","assets/familyPick-DguHL6Pq.js","assets/fans-BXo_QXE3.css","assets/fans-DNV2xQgk.js","assets/fashionThemes-DZNre_UI.js","assets/finale-BcMozN0e.js","assets/fireworksPhoto-BDFtUFlo.js","assets/frame-BvOXrIkn.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-C4h4j6WM.js","assets/gallery-ByTND-U-.js","assets/garden-CYRNEFz0.js","assets/garden-Cx69JnFw.js","assets/garden-DazHrlMv.css","assets/garden-glqYPE4Q.js","assets/garden-vvsMHYxB.js","assets/giftArt-CO0SgCg5.js","assets/guessMenu-5s5zeSXP.js","assets/harness-CPcKgFqe.js","assets/host-DG60jvX_.js","assets/hub-DC2iG4HB.js","assets/hub-DlYdDyqK.css","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-BRWvVPWG.css","assets/index-COJ4GiVe.css","assets/index-C_7NFKlQ.js","assets/index-Ci3N_bVx.js","assets/index-CmdPmYzh.css","assets/index-Cxfo8hxh.js","assets/index-CzT9pMAY.js","assets/index-D8d2gmZF.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-czrz3Tet.css","assets/index-p03sIRNj.js","assets/index-w0xKB6xi.js","assets/kit-BksUVNEg.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-BAEc3vvO.js","assets/memoryView-DtQqPz_G.js","assets/menuPick-ye-krcM3.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-D_Wyr54p.js","assets/order-DvIiP2kL.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-BxQFO0Sc.js","assets/photoBooth-CpM3shtB.js","assets/photoShoot-DhXUZ8Mc.js","assets/plumbing-DSGpnqsl.js","assets/progressConsent-BFruXKxm.js","assets/progressSync-DJKwKDUf.js","assets/promiseCard-BnpphMC5.js","assets/push-DSWe6zyb.js","assets/render-2YYzUfsg.js","assets/render-B-VFxc2V.js","assets/reveal-C-RVydeq.js","assets/rhythmDance-DCtl0fCy.js","assets/rng-LLIeWRGS.js","assets/runtime-DLpUBQdi.js","assets/scene-C28U2wSL.css","assets/scene-D1gzdzFA.js","assets/scene-D_BH3cOE.js","assets/scenes-Coo8sC1E.js","assets/session-BpahecWm.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-Dt-a4J1b.js","assets/spaRelax-DOxeYN_d.js","assets/stats-UgBhzbw4.js","assets/statsConsent-BEC8_TcE.js","assets/store-BxdOKZ5A.js","assets/store-CysE4OaF.js","assets/styles-DDT62FZD.js","assets/thoughts-BkypqLkf.js","assets/thoughts-lw9uL1wa.css","assets/tidy-DuVYnhKk.js","assets/touchDiag-C7KP65hR.js","assets/ui-BIfaquLd.js","assets/ui-BXfsvJ4i.css","assets/ui-BurU-WAR.css","assets/ui-C8H6hywI.css","assets/ui-CGwVRoRr.js","assets/ui-CWt3QUZc.js","assets/ui-DBiaM_QR.js","assets/ui-DEs63Evg.js","assets/ui-DRMHQF0i.js","assets/ui-Ddjozi8k.js","assets/ui-nhTh8xQ5.js","assets/ui-oFVi271F.js","assets/view-BUjVnVmp.js","assets/view-C5c_xCp7.css","assets/wardrobe-D8fHJjOl.js","assets/wires-D6u2mmQk.js","index.html","manifest.webmanifest"];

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
