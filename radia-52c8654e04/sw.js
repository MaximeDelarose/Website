/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8rbvny-047f001f';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-BRhD-qDA.js","assets/app-BaFhYVgN.js","assets/arrangeCare-Bh9IHhaK.js","assets/art-BM8YnseV.css","assets/art-CsJejzdv.js","assets/art-DVHq3e2q.js","assets/art-DowohwlF.js","assets/badge-C2pri7UA.js","assets/board-DAJMlX5s.js","assets/board-XtzwRxRo.css","assets/bouquet-BozH4Wkp.js","assets/braceletReveal-BK_eaial.js","assets/career-BKIGeyBP.css","assets/career-KQTnpNrm.js","assets/careerGame-zQZopdo6.js","assets/casino-CPpXP5Zn.js","assets/castle-BINwpB5N.js","assets/castle-BMvovhX-.css","assets/cat-B_jcMJ_K.js","assets/cat-DaPNr-Ui.css","assets/cat-Dm59ZV0A.js","assets/chess-core-DDhsYLKr.js","assets/chocolate-IuHnONYP.js","assets/chocolateBox-BAqQrEUA.js","assets/chocolaterie-CWDrM88v.js","assets/chocolaterie-CuqfjcNM.css","assets/cinemaQuiz-BVxir05-.js","assets/common-BoWYSsut.js","assets/creativeUi-Du1HuTcw.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-BWNbcS1-.js","assets/decorTable-Co20IM57.js","assets/demo-CCnAs1On.js","assets/drawing-BnU9wO8_.js","assets/dressVerdict-ByeOMMza.js","assets/dressing-CWJAkyGR.js","assets/dressing-DRvvLtmc.css","assets/faceStudio-DTOUuRjZ.js","assets/faceStudio-e8Y12Wa-.css","assets/family-CD2kwAPX.js","assets/family-gy-OT53v.css","assets/familyPick-Dqhq7sTf.js","assets/fans-BXo_QXE3.css","assets/fans-C_SjX78-.js","assets/fashionThemes-DtZCMACA.js","assets/finale-CmNM3__n.js","assets/fireworksPhoto-DiMypjz1.js","assets/frame-BjOGqr6N.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-BqFOw_D6.js","assets/gallery-AO514aQt.js","assets/garden-8yjsPdli.js","assets/garden-BYvDZoA-.js","assets/garden-DL2uZ6IQ.js","assets/garden-DaO8CGIa.js","assets/garden-DazHrlMv.css","assets/giftArt-BN693lT8.js","assets/guessMenu-Ce953PLu.js","assets/harness-CryA-EdE.js","assets/host-Cyl38Rhx.js","assets/hub-BPwcNtYH.js","assets/hub-DlYdDyqK.css","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index-050I03sP.js","assets/index-BRWvVPWG.css","assets/index-CCpfb9_W.js","assets/index-CFsxXeGK.js","assets/index-COJ4GiVe.css","assets/index-CbcnH2QB.js","assets/index-CmdPmYzh.css","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-Duqem7oV.js","assets/index-HO3yBC15.js","assets/index-WkapamfU.js","assets/index-czrz3Tet.css","assets/kit-DOzxEsJ8.css","assets/kit-yLYMr6_r.js","assets/memoryChallenge-DzDec-xJ.js","assets/memoryView-d5M-Z3m5.js","assets/menuPick-Bt2Yvi-9.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-BdOQPNbQ.js","assets/order-DCVoKM8M.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-BbtBU-cJ.js","assets/photoBooth-EilfFOQP.js","assets/photoShoot-DcXJ0VYt.js","assets/plumbing-DO1eA5HG.js","assets/progressConsent-CeMu2Dl9.js","assets/progressSync-C4Xtd0y7.js","assets/promiseCard-CRth3Aq8.js","assets/push-BwXkZhob.js","assets/render-BitRLylz.js","assets/render-D_MnpjR_.js","assets/reveal-B5-GnJH6.js","assets/rhythmDance-xjvlXrzB.js","assets/rng-LLIeWRGS.js","assets/runtime-pXX3teP7.js","assets/scene-B35JQqqi.js","assets/scene-C28U2wSL.css","assets/scene-DUZHHUnl.js","assets/scenes-u8J7baaq.js","assets/session-M05oUmiV.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-DrR7kIch.js","assets/spaRelax-Cdy7_s5l.js","assets/stats-hCyYwU5B.js","assets/statsConsent-D_O9UXok.js","assets/store-CUJQcmBV.js","assets/store-DP-ggQtr.js","assets/styles-DDT62FZD.js","assets/thoughts-DqUNAvD4.js","assets/thoughts-lw9uL1wa.css","assets/tidy-CyotUKGR.js","assets/touchDiag-CTL0NSAP.js","assets/ui-1ffYjncj.js","assets/ui-BIDv_bMM.js","assets/ui-BXfsvJ4i.css","assets/ui-BlUwscDD.js","assets/ui-BurU-WAR.css","assets/ui-CktjIaKW.js","assets/ui-CoZ2MEKc.js","assets/ui-DAtCzRqY.js","assets/ui-DpIS3Ze-.js","assets/ui-Dsnynvpi.js","assets/view-C5c_xCp7.css","assets/view-CXUWEI0T.js","assets/wardrobe-BqFa-7Pa.js","assets/wires-DZcru1AC.js","index.html","manifest.webmanifest"];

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
