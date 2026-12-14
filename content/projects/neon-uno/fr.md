---
title: NEON-UNO
kind: Projet scolaire · En équipe · 2026
tags: Vue 3, Node.js, Socket.io, Multijoueur en temps réel
facts:
  Catégorie: Scolaire (projet en équipe)
  Technologies: Vue 3, Vite, Node.js, Express, Socket.io
  Joueurs: Téléphone comme manette, grand écran comme arène, deux équipes en même temps
links:
  - [GitHub](https://github.com/yassine9-1/neon_uno)
gallery:
  - ![Une partie sur le grand écran](neon_uno_play.gif)
  - ![Lobby : QR code et équipes](neon_uno_lobby.webp)
  - ![Victoire de l'équipe bleue](neon_uno_victory.webp)
cover:
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: Un jeu de soirée pour une salle : les téléphones deviennent des manettes, le grand écran sert d'arène, et deux équipes jouent en même temps. La difficulté : garder tous les téléphones et l'écran synchronisés en temps réel.
points:
  - Beaucoup d'appareils en même temps : chaque carte et chaque secousse s'affichent tout de suite sur le grand écran
  - Ma partie : le lobby et les équipes, les effets des cartes sur le grand écran, et des joueurs ordinateur pour les places vides
---

Un jeu de soirée en présentiel inspiré du UNO. Un projecteur ou un grand écran sert d'arène commune ; chaque joueur scanne un QR code et son téléphone devient une manette. Il n'y a pas de tour : tout le monde, dans les deux équipes, joue en même temps, et la première carte valide marque des points.

![Lobby avec QR code et équipes](neon_uno_lobby.webp "Le lobby sur le grand écran : les joueurs scannent le QR code avec leur téléphone et sont répartis en deux équipes.")

## Pourquoi c'est amusant à plusieurs

- Pas besoin d'attendre son tour : toute la salle joue en même temps, l'écran bouge sans arrêt.
- Le téléphone n'est pas qu'un bouton : on le secoue pour piocher, et vite quand un « virus » apparaît, sinon on pioche 2 cartes.
- Jeu d'équipe : un Skip ou un Reverse gèle toute l'équipe adverse pendant quelques secondes.

![Une partie sur le grand écran](neon_uno_play.gif "Une partie sur le grand écran : des joueurs ordinateur en deux équipes, un +4 qui explose en arc-en-ciel, les points qui s'envolent, la barre de rivalité en haut.")

## La difficulté

Beaucoup de téléphones jouent au même moment, et le grand écran doit montrer le résultat tout de suite et de façon juste. Les téléphones et l'écran parlent à un serveur Node.js avec Socket.io, qui décide quelle carte compte et envoie le nouvel état à tout le monde.

## Ma partie

- Le lobby : entrée par QR code, équipes équilibrées.
- Le côté grand écran : effets des cartes, animations du score et visuels des cartes, pour que la salle suive la partie de loin.
- Des joueurs ordinateur (avec des règles, pas de l'IA) pour remplir les places vides.

![Victoire de l'équipe bleue](neon_uno_victory.webp "Fin de partie : l'équipe bleue atteint 100 points en premier.")
