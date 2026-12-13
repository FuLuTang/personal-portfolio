---
title: Jeu Vidéo RPG 2D
kind: Scolaire · binôme · BUT1
tags: C++, SDL2, Logique de jeu
facts:
  Catégorie: Scolaire (binôme, BUT1 semestre 1)
  Technologies: C++, SDL2, SDL_image
  Période: octobre 2024 – janvier 2025
gallery:
  - ![Gameplay](2DGame_gameing.webp)
  - ![Game Over Screen](2DGame_gameover.webp)
  - ![Code Snippet](2DGame_code.webp)
summary: En binôme, toute la logique d'un jeu d'aventure 2D en pixel art, écrite en C++ sur une petite base SDL2 fournie par l'enseignant.
---

Projet du premier semestre de BUT1, en binôme. L'enseignant fournissait une petite base qui gère la fenêtre, les images et le clavier avec SDL2 ; nous avons écrit le jeu en C++ par-dessus.

## Ce que nous avons écrit

- Lecture des niveaux et du dictionnaire d'objets depuis des fichiers texte ; carte en tuiles, cases libres ou bloquées.
- Déplacement du personnage, animation de marche et collisions.
- Ennemis (squelette, fantôme) qui bougent seuls, avec une vitesse et un mode de déplacement réglables, en plus de ce que demandait le sujet.
- Ramassage d'objets : on gagne quand tout est ramassé, on perd si on touche un ennemi.

![En jeu](2DGame_gameing.webp "En jeu : une pièce en tuiles avec des pièces d'or, un squelette et un fantôme") ![Écran Game over](2DGame_gameover.webp "Écran Game over quand un ennemi touche le joueur")

Ce projet m'a fait découvrir la boucle de jeu, l'animation de sprites et la détection de collisions, et m'a appris à organiser un programme C++ en plusieurs classes.

![Écran BRAVO et code C++](2DGame_code.webp "L'écran BRAVO quand le niveau est réussi, à côté du code C++ et de la console")
