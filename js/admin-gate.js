/* =========================================================================
   Jeux web réservés aux admins du site (profil Supabase « admin »).

   À charger dans le <head>, AVANT tout le reste :
     • page de jeu :   <script src="js/admin-gate.js" data-gate="game"></script>
       → la page reste masquée tant qu'on ne sait pas ; si le compte n'est pas
         admin, un écran « Réservé » remplace le jeu.
     • autre page :    <script src="js/admin-gate.js"></script>
       → tout élément [data-admin-only] est masqué pour les non-admins.

   Le résultat est gardé en cache (localStorage « site-admin ») pour éviter un
   clignotement ; il est revérifié à chaque page et la page se recharge une
   fois si le cache était faux.
   Vue visiteur : un admin a un bouton tout en haut de chaque page pour voir le
   site comme un non-admin (localStorage « site-admin-view » = "visitor").
   NB : site statique → c'est un masquage, pas une protection des fichiers.
   ========================================================================= */
(function () {
  "use strict";
  var me = document.currentScript;
  var isGame = !!(me && me.getAttribute("data-gate") === "game");
  var root = document.documentElement;
  var CACHE = "site-admin", VIEW = "site-admin-view";

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function hasToken() {
    try { for (var i = 0; i < localStorage.length; i++) if (/^sb-.+-auth-token$/.test(localStorage.key(i))) return true; } catch (e) {}
    return false;
  }

  var returning = /[?&]code=/.test(location.search);
  var cached = lsGet(CACHE) === "1" && hasToken();
  var known = !hasToken() && !returning;          // pas connecté : on sait déjà que ce n'est pas un admin
  if (!hasToken()) { lsSet(CACHE, null); lsSet(VIEW, null); }
  var preview = lsGet(VIEW) === "visitor";        // admin qui regarde le site en visiteur
  var shown = cached && !preview;                 // ce que la page affiche : admin ou visiteur

  var css =
    "html:not(.is-admin) [data-admin-only]{display:none!important}" +
    "html.adm-wait body{visibility:hidden!important}" +
    "html.adm-locked body>*:not(.adm-wall):not(.adm-switch){display:none!important}" +
    "html.adm-locked body{overflow:hidden!important}" +
    ".adm-wall{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;" +
    "background:#1b2a20;color:#fdf3de;font:16px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center}" +
    ".adm-box{max-width:420px;background:#fdf3de;color:#2b2140;border:3px solid #2b2140;border-radius:14px;padding:28px 24px;box-shadow:0 6px 0 #2b2140}" +
    ".adm-box .adm-ico{font-size:44px;line-height:1;margin:0 0 8px}" +
    ".adm-box h1{font-size:22px;margin:0 0 8px}" +
    ".adm-box p{margin:0 0 18px;opacity:.85}" +
    ".adm-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}" +
    ".adm-btn{appearance:none;border:2px solid #2b2140;border-radius:10px;padding:10px 16px;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;" +
    "background:#e8873a;color:#2b2140;text-decoration:none;display:inline-block}" +
    ".adm-btn.alt{background:transparent}" +
    ".adm-switch{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147483001;appearance:none;margin:0;white-space:nowrap;" +
    "padding:calc(5px + env(safe-area-inset-top,0px)) 12px 6px;border:2px solid #2b2140;border-top:0;border-radius:0 0 10px 10px;" +
    "background:#1b2a20;color:#fdf3de;font:600 12px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;cursor:pointer}" +
    // pages avec en-tête : barre au-dessus de l'en-tête (elle ne recouvre rien)
    "html:not(.adm-locked) .adm-switch.is-bar{position:relative;left:auto;transform:none;display:block;width:100%;border-width:0 0 2px;border-radius:0}" +
    ".adm-switch.is-visitor{background:#e8873a;color:#2b2140}" +
    ".adm-switch:focus-visible{outline:3px solid #ffd23f}" +
    "@media print{.adm-switch{display:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || root).appendChild(st);

  if (shown) root.classList.add("is-admin");
  if (cached) onBody(addSwitch);
  if (isGame && !shown) {
    if (known || cached) { root.classList.add("adm-locked"); onBody(wall); }
    else root.classList.add("adm-wait");
  }

  window.SiteAdmin = { real: cached, admin: shown };

  function onBody(fn) {
    if (document.body) fn(); else document.addEventListener("DOMContentLoaded", fn);
  }

  // bouton admin <-> visiteur, uniquement pour un vrai admin
  function addSwitch() {
    if (document.querySelector(".adm-switch")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "adm-switch" + (preview ? " is-visitor" : "");
    b.textContent = preview ? "👁 Vue visiteur · repasser admin" : "🛠 Mode admin · voir en visiteur";
    b.addEventListener("click", function () { lsSet(VIEW, preview ? null : "visitor"); location.reload(); });
    if (document.querySelector(".site-header")) {
      b.className += " is-bar";
      // page en haut : sans ça, le navigateur la décale pour compenser et la barre sort de l'écran
      if (window.pageYOffset < 1) {
        root.style.overflowAnchor = "none";
        setTimeout(function () { root.style.overflowAnchor = ""; }, 300);
      }
      document.body.insertBefore(b, document.body.firstChild);
    }
    else document.body.appendChild(b);
  }

  function wall() {
    if (document.querySelector(".adm-wall")) return;
    var logged = hasToken();
    var w = document.createElement("div");
    w.className = "adm-wall";
    w.innerHTML =
      '<div class="adm-box" role="alert">' +
      '<p class="adm-ico" aria-hidden="true">🔒</p>' +
      "<h1>Jeu réservé</h1>" +
      "<p>" + (logged ? "Les jeux navigateur sont pour l'instant réservés à l'admin du site. Ce compte n'y a pas accès."
                      : "Les jeux navigateur sont pour l'instant réservés à l'admin du site.") + "</p>" +
      '<div class="adm-row">' +
      '<a class="adm-btn" href="jeux.html">← Mes autres jeux</a>' +
      (logged ? "" : '<button class="adm-btn alt" type="button" data-adm-login>Connexion admin</button>') +
      "</div></div>";
    document.body.appendChild(w);
    var b = w.querySelector("[data-adm-login]");
    if (b) b.addEventListener("click", function () {
      b.disabled = true; b.textContent = "…";
      ensureAuth().then(function (A) { return A.signIn(); }).catch(function () { b.disabled = false; b.textContent = "Connexion admin"; });
    });
  }

  function load(src) {
    return new Promise(function (ok, ko) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko;
      document.head.appendChild(s);
    });
  }
  function ensureAuth() {
    if (window.SiteAuth) return Promise.resolve(window.SiteAuth);
    return (window.SITE ? Promise.resolve() : load("js/data.js?v=20261118ft1"))
      .then(function () { return window.SiteAuth ? null : load("js/auth.js?v=20261227ad1"); })
      .then(function () { return window.SiteAuth; });
  }

  function apply(real) {
    var view = real && !preview;
    lsSet(CACHE, real ? "1" : null);
    window.SiteAdmin.real = real; window.SiteAdmin.admin = view;
    if (view !== shown && !isGame) { location.reload(); return; }   // le hub filtre ses cartes au chargement
    root.classList.toggle("is-admin", view);
    root.classList.remove("adm-wait");
    var sw = document.querySelector(".adm-switch");
    if (real) onBody(addSwitch); else if (sw) sw.remove();
    if (isGame && !view) { root.classList.add("adm-locked"); onBody(wall); }
  }

  if (known) { window.SiteAdmin.admin = false; return; }

  // Connecté (ou retour de Google) : on vérifie le profil une fois la page chargée.
  function verify() {
    ensureAuth().then(function (A) {
      if (!A) return apply(false);
      return A.ready.then(function (s) {
        apply(!!(s && s.user && s.profile && s.profile.admin));
        A.on(function (s2) {
          var now = !!(s2 && s2.user && s2.profile && s2.profile.admin);
          if (s2 && s2.user && !s2.profile) return;   // profil en cours de chargement
          if (now !== window.SiteAdmin.real) { lsSet(CACHE, now ? "1" : null); location.reload(); }
        });
      });
    }).catch(function () { apply(false); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", verify); else verify();
})();
