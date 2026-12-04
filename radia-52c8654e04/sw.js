/* Service worker de RADIA — généré à la build (voir vite.config.ts). */
const VERSION = 'mx8t6o7p-fb4dc927';
const CACHE = 'radia-' + VERSION;
const PRECACHE = ["assets/adapters-Bhvl9Tsy.js","assets/ambient-uMMyUSes.js","assets/app-CQvJ73cR.js","assets/arrangeCare-BsfigTWl.js","assets/art-BM8YnseV.css","assets/art-CEVV7IWI.js","assets/art-Daqcc8x6.js","assets/art-sLETF-kr.js","assets/badge-DRnjrdWg.js","assets/board-52wj_whK.js","assets/board-XtzwRxRo.css","assets/bouquet-DCTL92vr.js","assets/braceletReveal-ILmZ2DFL.js","assets/career-BKIGeyBP.css","assets/career-BaDmBEtX.js","assets/careerGame-objvcIkE.js","assets/casino-DaTI-i6T.js","assets/castle-BMvovhX-.css","assets/castle-CgORsMuR.js","assets/cat-CIQ7y13e.js","assets/cat-DaPNr-Ui.css","assets/cat-mmFFjwC5.js","assets/chess-core-DDhsYLKr.js","assets/chocolate-CVbUF4eN.js","assets/chocolateBox-BCJ5E4_F.js","assets/chocolaterie-BV-C5UWA.js","assets/chocolaterie-CuqfjcNM.css","assets/cinemaQuiz-DX6SJpo-.js","assets/common-TUNUyRzC.js","assets/creativeUi-CTN8uBMH.js","assets/dancing-script-latin-700-normal-CX8AaSVl.woff2","assets/data-CD9eKOs4.js","assets/data-DgExB6gu.js","assets/decor-LJdKBll4.js","assets/decorTable-BO0KVhph.js","assets/demo-CCnAs1On.js","assets/drawing-DTcvz1v9.js","assets/dressVerdict-Ce72ZHxt.js","assets/dressing-Cdwd0JRN.js","assets/dressing-DRvvLtmc.css","assets/faceStudio-EJENWdpo.js","assets/faceStudio-e8Y12Wa-.css","assets/family-CLaLqUbk.js","assets/family-gy-OT53v.css","assets/familyPick-BkUKWgYR.js","assets/fans-BXo_QXE3.css","assets/fans-DRfTyRjg.js","assets/fashionThemes-DW6UT9HQ.js","assets/finale-CL-PXWT2.js","assets/fireworksPhoto-Cxz7KW9d.js","assets/frame-2sozKk7D.js","assets/fredoka-latin-400-normal-Bxuk_fn1.woff2","assets/fredoka-latin-500-normal-DjswcPAG.woff2","assets/fredoka-latin-600-normal-5ja5qWal.woff2","assets/fredoka-latin-700-normal-C3QZl44p.woff2","assets/fx-BidEFjxh.js","assets/gallery-DaiLtfmi.js","assets/garden-Cob3hCd4.js","assets/garden-DGi-v731.js","assets/garden-DNtrQCQ_.js","assets/garden-DazHrlMv.css","assets/garden-VMMG2Lg0.js","assets/giftArt-W4QpgYIR.js","assets/guessMenu-CX2YJ6EY.js","assets/harness-DwBP6Vyb.js","assets/host-ThNsnsEP.js","assets/hub-DlYdDyqK.css","assets/hub-Ywa473i7.js","assets/icon-06WJK2X5.css","assets/icon-C_gFcWPp.js","assets/icons/apple-touch-icon.png","assets/icons/favicon-64.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/incidents-J7BMtWdS.css","assets/index--zDFRu36.js","assets/index-2Fv4ZkBC.js","assets/index-BRWvVPWG.css","assets/index-BoyT5t0z.js","assets/index-BwaPgzHt.js","assets/index-C8jF1Fto.js","assets/index-COJ4GiVe.css","assets/index-CmdPmYzh.css","assets/index-DLrBqtrw.js","assets/index-DZV28E8t.css","assets/index-D_Bfde9M.css","assets/index-McY3yj--.js","assets/index-czrz3Tet.css","assets/kit-Bb6npe4W.js","assets/kit-DOzxEsJ8.css","assets/memoryChallenge-DmYIIwDx.js","assets/memoryView-BcT9kFY9.js","assets/menuPick-BgQ217Pn.js","assets/music/radia-lingering-notes.mp3","assets/music/radia-quiet-resolution.mp3","assets/music/radia-theme-2.mp3","assets/music/radia-theme.mp3","assets/music/radia-warm-world.mp3","assets/necklace-BgN1v2QW.css","assets/notice-jWrrglQb.js","assets/order-oFSSDZ2N.js","assets/p/bust-auguste.bin","assets/p/bust-radia-nc.bin","assets/p/bust-radia.bin","assets/p/char-auguste.bin","assets/p/char-radia-nc.bin","assets/p/char-radia.bin","assets/p/crownp-gold.bin","assets/p/face-auguste.bin","assets/p/face-radia.bin","assets/p/facep-radia.bin","assets/p/family.bin","assets/p/head-auguste.bin","assets/p/head-new.bin","assets/p/headp-radia-nc.bin","assets/p/p1.bin","assets/p/p2.bin","assets/p/p3.bin","assets/p/p4.bin","assets/p/p5.bin","assets/p/p6.bin","assets/p/voice_m4a.bin","assets/p/voice_mp3.bin","assets/phaser-0YPJO2g1.js","assets/phone-BFbh0pIY.js","assets/photoBooth-DtBEjeSI.js","assets/photoShoot-DC6fV-b8.js","assets/plumbing-Bjw19r0q.js","assets/progressConsent-Xwx6GiBJ.js","assets/progressSync-bQNQitV5.js","assets/promiseCard-B0Ybgw3w.js","assets/push-a8zPnvTq.js","assets/render-Chj06PCc.js","assets/render-DdQfuyyk.js","assets/reveal-CEJnY0Y2.js","assets/rhythmDance-BboQZ9CK.js","assets/rng-LLIeWRGS.js","assets/runtime-C1pcafJX.js","assets/scene-C28U2wSL.css","assets/scene-DLEk3UDm.js","assets/scene-P1LbdtVz.js","assets/scenes-DM6WGXgI.js","assets/session-JGRRE0Aa.js","assets/shopChest-SpMuD6Lk.js","assets/shopTry-BpLiLP4H.js","assets/spaRelax-BK2B1zt4.js","assets/stats-Bhhn12Pd.js","assets/statsConsent-DPt-ipTE.js","assets/store-B0kBCLjg.js","assets/store-BL-zHxKB.js","assets/styles-DDT62FZD.js","assets/thoughts-Hvl3yAql.js","assets/thoughts-lw9uL1wa.css","assets/tidy-JuQTCUP7.js","assets/touchDiag-DBHguwLH.js","assets/ui-7llCJfPA.js","assets/ui-BGX--Qvs.js","assets/ui-BQkQi5_z.js","assets/ui-BXfsvJ4i.css","assets/ui-BurU-WAR.css","assets/ui-C8H6hywI.css","assets/ui-CAmdgU6c.js","assets/ui-Coc7WrvH.js","assets/ui-D4arUQh_.js","assets/ui-DHb53A1Y.js","assets/ui-DLECZJRW.js","assets/ui-RyObFXHv.js","assets/view-C5c_xCp7.css","assets/view-cOGAgzfd.js","assets/wardrobe-C6kmvTra.js","assets/wires-kNO_72Wi.js","index.html","manifest.webmanifest"];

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
