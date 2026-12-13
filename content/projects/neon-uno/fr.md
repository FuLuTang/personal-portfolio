---
title: NEON-UNO
kind: Scolaire · Projet en équipe
tags: Vue 3, Node.js, Socket.io, AI Bots
facts:
  Catégorie: Scolaire (projet en équipe)
  Technologies: Vue 3, Vite, Node.js, Express, Socket.io
  Joueurs: Téléphone comme manette, grand écran comme arène, deux équipes en même temps
links:
  - [GitHub](https://github.com/yassine9-1/neon_uno)
gallery:
  - ![Explosion de particules sur un +4](neon_uno_burst.webp)
  - ![Score flottant après une carte jouée](neon_uno_score.webp)
  - ![Lobby : QR code et équipes](neon_uno_lobby.webp)
  - ![Victoire de l'équipe bleue](neon_uno_victory.webp)
cover:
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: Un UNO multijoueur sur grand écran : on rejoint avec son téléphone par QR code, deux équipes jouent toutes en même temps, avec des IA de plusieurs niveaux.
points:
  - 11 PR fusionnées : passage à Vue 3 + Vite, lobby et équipes, joueurs IA
  - IA : même couleur d'abord, heuristique, anticipation à 2 coups
---

Un jeu multijoueur en présentiel inspiré du UNO. Le projecteur ou un grand écran sert d'arène commune, et chaque joueur utilise son téléphone comme manette : on scanne un QR code, on est placé dans l'équipe bleue ou rose, et tout le monde joue en même temps. Le premier à poser une carte valide marque des points ; la première équipe à 100 points gagne.

![Lobby avec QR code et équipes](neon_uno_lobby.webp "Le lobby sur le grand écran : les joueurs scannent le QR code avec leur téléphone et sont répartis en deux équipes.")

## Points forts

- On secoue le téléphone pour piocher ; un « virus » apparaît au hasard et il faut secouer le téléphone en 5 secondes pour guérir, sinon on pioche 2 cartes.
- Un Skip ou un Reverse gèle toute l'équipe adverse pendant quelques secondes.
- Le score tient compte du nombre de cartes en main, de la variété des couleurs, d'une pénalité pour la même couleur jouée à la suite, de la durée de la partie et du nombre de joueurs.
- Dans le lobby, on peut équilibrer les équipes et ajouter jusqu'à 5 IA.

![Explosion arc-en-ciel sur un +4](neon_uno_burst.webp) ![Score qui monte après une carte](neon_uno_score.webp "Effets sur le grand écran : une explosion arc-en-ciel sur un +4, et le score qui monte après une carte valide.")

## Ma partie

- 11 PR fusionnées dans le projet d'équipe (dont 5 confiées à l'agent de code Copilot, que j'ai relues puis fusionnées).
- J'ai mené le passage du front-end à Vue 3 + Vite, et fait le lobby avec les équipes, l'écran de départ, les animations des cartes et les visuels des cartes.
- J'ai écrit les joueurs IA : même couleur d'abord, une heuristique par priorité de cartes, et le niveau le plus fort qui anticipe 2 coups et choisit la carte qui rapporte le plus de points par seconde.

![Victoire de l'équipe bleue](neon_uno_victory.webp "Fin de partie : l'équipe bleue atteint 100 points en premier.")
