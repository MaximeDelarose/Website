# Flipper ♡ (mini-jeu)

Entrées : bouton **FLIPPER ♡** de l'accueil et section « Mini-jeux d'arcade » de la carte (`src/flipper/ui.ts → openFlipper()`).

## Architecture (`src/flipper/`)
| Fichier | Rôle |
|---|---|
| `physics.ts` | Moteur pur et déterministe : pas fixe 1/300 s, vitesse max 1 400 px/s, bille r = 8, batteurs = capsules (vitesse de contact = ω × bras), segments / cercles / capteurs, porte à sens unique. Aucune traversée de mur. |
| `board.ts` | Géométrie du plateau 360 × 640 (arc, bumpers, élastiques, rampe, étoiles, couloirs, diamants, plongeur). |
| `game.ts` | Règles : 3 billes, score, combo (fenêtre 1,6 s, +5 % par maillon, max 20), multiplicateur ×1-5, 5 étoiles → rampe allumée, rampe → zone secrète, 3 diamants → multibille, bille sauvée, anti-blocage, 7 objectifs. |
| `rewards.ts` | `settle()` : récompenses **plafonnées** dans l'économie existante (aucune monnaie nouvelle). |
| `render.ts` | Canvas 2D : décor fixe pré-rendu + calque vivant (sprites, halos pré-calculés, pas de `shadowBlur` en boucle). |
| `ui.ts` | DOM, commandes tactiles, boucle, sons / vibrations, pause, fin de partie. |

## Commandes
Moitié gauche / droite de l'écran = batteur gauche / droit (multi-touch). Plongeur : appui sur le bas-droit, **tap = tir à 85 %**, appui long = tir plus fort. Pause automatique si l'application passe en arrière-plan. Clavier (test) : ← → / Espace / Échap.

## Plafonds de récompenses
- Pièces : min(60, score / 4 000) par partie, **400 / jour**, 10 parties rémunérées / jour.
- Énergie : 2 à 60 000, 2 de plus à 150 000, **6 / jour**.
- Objectifs : 60 pièces la 1re fois, puis 15 pièces / jour et par objectif.
- Diamants : uniquement par exploits **à vie** (multibille 5, zone secrète 5, scores 100 k / 250 k / 500 k = 5 / 10 / 20).
- Accessoire exclusif `hd-flipper-star` (barrette étoilée) à 250 000, une seule fois.
- Le jour de référence ne recule jamais (changer l'horloge ne remet pas les plafonds à zéro).

## Sauvegarde
`fun.flipper` (`src/season/state.ts` : record, parties, total, objectifs à vie, compteurs du jour). Nettoyage à la lecture (`sanitizeFlipper`).

## Performance
Le décor Phaser de l'accueil est mis en veille pendant le jeu (`game().loop.sleep()` / `wake()`). Mesuré en Chromium émulé sans GPU : mise à jour ≈ 0,1 ms, dessin ≈ 0,3 ms par image.
