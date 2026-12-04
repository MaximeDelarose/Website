/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8rzc0o-05bf1979';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-DqkwNNXh.js","assets/app-DS8zlzW_.js","assets/arrangeCare-2tgS1mIR.js","assets/art-BM8YnseV.css","assets/art-BMwmWnyu.js","assets/art-C_SlOugE.js","assets/art-bu_v-3Oo.js","assets/badge-C7dEi8Vs.js","assets/board-BC8sDbHR.js","assets/board-XtzwRxRo.css","assets/bouquet-FEREHtiW.js","assets/braceletReveal-C5Z3a3cr.js","assets/career-BKIGeyBP.css","assets/career-DL1z-Cai.js","assets/careerGame-BxdsQeU7.js","assets/casino-DP3blVSP.js","assets/castle-64qTgHKw.js","assets/castle-BMvovhX-.css","assets/cat-CRo36lMH.js","assets/cat-DYR5OofJ.js","assets/cat-DaPNr-Ui.css","assets/chess-core-DDhsYLKr.js","assets/chocolate-Ih2NGVx6.js","assets/chocolateBox-BPSLYmVV.js","assets/chocolaterie-BedNmEk8.js","assets/chocolaterie-CuqfjcNM.css","assets/cinemaQuiz-BVLKfSLE.js","assets/common-C8HBkm3f.js","assets/creativeUi-BBVUVeta.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-CCTqNsyc.js","assets/decorTable-BOP4mnsx.js","assets/demo-CCnAs1On.js","assets/drawing-DnVw6fmy.js","assets/dressVerdict-DimGMNbU.js","assets/dressing-DRvvLtmc.css","assets/dressing-QrSfjJeL.js","assets/faceStudio-DdiBlgv7.js","assets/faceStudio-e8Y12Wa-.css","assets/family-DgoPbdtR.js","assets/family-gy-OT53v.css","assets/familyPick-DbyNnCmQ.js","assets/fans-BXo_QXE3.css","assets/fans-DkqnLrGB.js","assets/fashionThemes-C3EE3xt_.js","assets/finale-C6eTh02Y.js","assets/fireworksPhoto-CmysNf5u.js","assets/frame-C5YBNiZZ.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-DYCITNSG.js","assets/gallery-BkzzIBU3.js","assets/garden-BDkub310.js","assets/garden-C8XnLPfo.js","assets/garden-CSl7y4fo.js","assets/garden-D5U-ysF7.js","assets/garden-DazHrlMv.css","assets/giftArt-Dr91-i2Y.js","assets/guessMenu-NoIkoKpZ.js","assets/harness-QYA-RA_E.js","assets/host-BEGQMyUQ.js","assets/hub-B1rF6ONR.js","assets/hub-DlYdDyqK.css","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-AlQ4YYxh.js","assets/index-BRWvVPWG.css","assets/index-BdsLDh3u.js","assets/index-COJ4GiVe.css","assets/index-CeCNy_j4.js","assets/index-CmdPmYzh.css","assets/index-CwtRLfOb.js","assets/index-DB-iDTi6.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-Dw4Lw0tM.js","assets/index-czrz3Tet.css","assets/index-mqBLVaA7.js","assets/kit-CzcXcuf_.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-CBObDV0o.js","assets/memoryView-B-sw6Sl1.js","assets/menuPick-oluurDfr.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-vng_cG8t.js","assets/order-DfODylom.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-8RhsDH9D.js","assets/photoBooth-C8cd_Bbv.js","assets/photoShoot-jOHM9d7b.js","assets/plumbing-CwMOa3In.js","assets/progressConsent-CzKF5oVT.js","assets/progressSync-CCFyJT13.js","assets/promiseCard-D3N6_pE7.js","assets/push-DDYsPtIf.js","assets/render-Cpn-6iZG.js","assets/render-DdLaIHwg.js","assets/reveal-_JqV5BjF.js","assets/rhythmDance-OGn9hPJ8.js","assets/rng-LLIeWRGS.js","assets/runtime-BxzOJF0M.js","assets/scene-C28U2wSL.css","assets/scene-K0d_aFhq.js","assets/scene-jlgOLwXF.js","assets/scenes-fhOuo7I6.js","assets/session-C8u5I9n-.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-Cosue6U-.js","assets/spaRelax-CpL0lt2Z.js","assets/stats-PfeCf6Si.js","assets/statsConsent-BvgleI0_.js","assets/store-D16vtB-B.js","assets/store-DJx63boS.js","assets/styles-DDT62FZD.js","assets/thoughts-BgAafKdo.js","assets/thoughts-lw9uL1wa.css","assets/tidy-bvlCzuvX.js","assets/touchDiag-BklZSCR-.js","assets/ui-BB-788yC.js","assets/ui-BQQvPITr.js","assets/ui-BXfsvJ4i.css","assets/ui-BurU-WAR.css","assets/ui-C8H6hywI.css","assets/ui-CEIh6TbO.js","assets/ui-CEOWObri.js","assets/ui-CGvkfigA.js","assets/ui-DKw-eJNS.js","assets/ui-J6uocL1g.js","assets/ui-X7ukDMCC.js","assets/ui-waDPB-7p.js","assets/view-C4Mu6AgZ.js","assets/view-C5c_xCp7.css","assets/wardrobe-3ktZ2Axn.js","assets/wires-CnOoKZcG.js","index.html","manifest.webmanifest"];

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
