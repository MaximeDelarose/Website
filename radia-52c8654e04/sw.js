/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8uhmxy-8b6f2fd5';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-CV4BNCqR.js","assets/app-DczPIGVU.js","assets/arrangeCare-DoI9PxkS.js","assets/art-BM8YnseV.css","assets/art-Bx6EgOZ0.js","assets/art-CCB7jzTf.js","assets/art-NLtPJKL7.js","assets/badge-DyfzUGDE.js","assets/board-4MiBgw49.js","assets/board-XtzwRxRo.css","assets/bouquet-B5_Wsu1X.js","assets/braceletReveal-DcmcaPFa.js","assets/career-BKIGeyBP.css","assets/career-DDLePipu.js","assets/careerGame-BNZJSXv1.js","assets/casino-ixqtAOub.js","assets/castle-BD7AZ2WI.js","assets/castle-BMvovhX-.css","assets/cat-4oacc8bl.js","assets/cat-D4ibKPYY.js","assets/cat-DaPNr-Ui.css","assets/chess-core-DDhsYLKr.js","assets/chocolate-DXElXpvw.js","assets/chocolateBox-DyDH0B79.js","assets/chocolaterie-CuqfjcNM.css","assets/chocolaterie-DnvqbEfe.js","assets/cinemaQuiz-BArZBbeh.js","assets/common-xCmdCC15.js","assets/creativeUi-AuGKvfT9.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-waAZer2g.js","assets/decorTable-BXWw6frj.js","assets/demo-CCnAs1On.js","assets/drawing-D5MjxC4B.js","assets/dressVerdict-mstmnCVr.js","assets/dressing-BC-OwAcA.js","assets/dressing-DRvvLtmc.css","assets/faceStudio-e8Y12Wa-.css","assets/faceStudio-wobvHScp.js","assets/family-gy-OT53v.css","assets/family-uzx9YATy.js","assets/familyPick-C9M9w2-n.js","assets/fans-BXo_QXE3.css","assets/fans-C1YAVEcp.js","assets/fashionThemes-Bv0lO6uA.js","assets/finale-BlIhybJJ.js","assets/fireworksPhoto-CQXmic-T.js","assets/frame-fmXxKc0F.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-DVHDhqia.js","assets/gallery-aIvfMxvJ.js","assets/garden-BpmxpaxC.js","assets/garden-CHQTa5_R.js","assets/garden-CHlAdGc8.js","assets/garden-DazHrlMv.css","assets/garden-Dbl7CuX0.js","assets/giftArt-Put-Vsn8.js","assets/guessMenu-BXmOxJkX.js","assets/harness-BlxtIOwz.js","assets/host-TouCOI8H.js","assets/hub-BIbcWSUH.js","assets/hub-DlYdDyqK.css","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-BRWvVPWG.css","assets/index-BW762sDo.js","assets/index-CID0Dmym.js","assets/index-CIofkhbk.js","assets/index-COJ4GiVe.css","assets/index-CgTw9Zh-.js","assets/index-CmdPmYzh.css","assets/index-CoOQivbM.js","assets/index-DK7F1KbI.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-DhDg4Kca.js","assets/index-czrz3Tet.css","assets/kit-CvtNmxM7.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-DSSdOnMb.js","assets/memoryView-scakbv-S.js","assets/menuPick-BsP-_tyO.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-DQE8p6Jm.js","assets/order-BqMM4EW5.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-CsJTYl46.js","assets/photoBooth-_Jp5wYBm.js","assets/photoShoot-CbpO1GRY.js","assets/plumbing-zf1JAvpq.js","assets/progressConsent-06EXmk7h.js","assets/progressSync-DXEHJQfn.js","assets/promiseCard-W1pdui1u.js","assets/push-D9mdHIda.js","assets/render-CD3_Cai0.js","assets/render-DM4VXtwo.js","assets/reveal-DAtw6WP9.js","assets/rhythmDance-Cq2RvOfB.js","assets/rng-LLIeWRGS.js","assets/runtime-CFNrlluI.js","assets/scene-C28U2wSL.css","assets/scene-CItIM_8V.js","assets/scene-l3LlAXnb.js","assets/scenes-B8r3lj80.js","assets/session-Bmv3dYth.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-BHZoGas-.js","assets/spaRelax-D90GpG06.js","assets/stats-Bol_twvj.js","assets/statsConsent-BbNkRog4.js","assets/store-CUzVS1BU.js","assets/store-CzDsv0qz.js","assets/styles-DDT62FZD.js","assets/thoughts-CZh_UnNL.js","assets/thoughts-lw9uL1wa.css","assets/tidy-DhLn-ASM.js","assets/touchDiag-D17sBDCM.js","assets/ui-B7alMmQL.js","assets/ui-BXfsvJ4i.css","assets/ui-BurU-WAR.css","assets/ui-C1bfcMZL.js","assets/ui-C8H6hywI.css","assets/ui-D1I-QJ4E.js","assets/ui-D9DaPYMp.js","assets/ui-D_kZR89H.js","assets/ui-DuxBplEf.js","assets/ui-ECVSD3Q6.js","assets/ui-kMIVRrXW.js","assets/ui-l_NjDfv1.js","assets/view-C5c_xCp7.css","assets/view-CRf3j4cq.js","assets/wardrobe-CDsxKbs3.js","assets/wires-MUs4R6AL.js","index.html","manifest.webmanifest"];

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
