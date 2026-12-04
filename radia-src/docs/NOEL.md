# Mise à jour de Noël (RADIA ♡)

## Période
- Saison active du **1er décembre au 6 janvier** (heure de **Paris**, `Intl.DateTimeFormat('Europe/Paris')`), automatiquement.
- Réglage « Ambiance de saison » (Paramètres) : coupe la neige et les décorations ; le calendrier de l'Avent reste accessible pendant sa période.
- Les objets de la collection d'hiver sont **conservés définitivement** (garde-robe, Mon Monde).

## Heure de confiance (anti-triche)
- `src/season/clock.ts` : l'heure du serveur est lue dans l'en-tête `Date` de `version.json` (jamais mis en cache : le service worker le sert en réseau seul).
- Décalage appareil → serveur stocké (`localStorage['radia.tt']`) ; hors-ligne il reste valable **36 h**, jamais en arrière.
- Changer l'horloge de l'appareil ne permet donc ni d'ouvrir une case en avance ni de réouvrir une case.
- Outils de test **uniquement en localhost** : `localStorage['radia.debug.date'] = 'AAAA-MM-JJ[THH:MM]'`, `localStorage['radia.debug.season'] = 'on'|'off'`.

## Calendrier de l'Avent (`src/season/advent.ts`, `src/ui/screens/advent.ts`)
- 24 cases. Case *n* ouvrable à partir du *n* décembre ; du 24 décembre au 6 janvier toutes les cases manquées se rattrapent. Les cases futures ne s'ouvrent jamais.
- La case est **marquée avant** l'attribution ; le cadeau passe par `openGift` avec la clé `advent-<année>-<n>` (idempotent). Les cases restent marquées, les récompenses ne sont jamais retirées.
- Total d'une année ≈ 2 350 pièces, 160 diamants, 30 énergie, plus des objets d'hiver (cases 3, 5, 7, 9, 11, 13, 15, 16, 18, 20, 21, 23, 24).

## Accueil
- Thème Phaser `noel` (ciel violet→rose, Tour Eiffel dorée, toits enneigés, fenêtres chaudes), neige sur 3 plans + flocons flous dans les marges, guirlande, sapin, cadeaux, étoiles scintillantes.
- Radia et Auguste ne sont **pas modifiés** (seule une lueur chaude ambiante).
- `prefers-reduced-motion` / réglage : image fixe, aucune boucle d'animation. Tout est en `pointer-events: none`.

## Collection d'hiver
Pulls (`top-noel-sweater`, `top-noel-cream`), robes (`dr-noel-pull`, `-velvet`, `-evening`, `-snow`), manteaux (`jk-noel-coat`, `jk-noel-camel`), écharpe, bonnet / bois / bonnet de Père Noël, boucles givrées ; meubles : sapin, cheminée, pile de cadeaux, guirlande lumineuse, couronne, boule à neige, tapis. Dessinés dans `avatarNoel.ts` / `furnitureNoel.ts`. Aperçu : `?planche`.

## Retour arrière
Tag `radia-pre-noel-78d6556` = dernière version publiée avant cette mise à jour.
