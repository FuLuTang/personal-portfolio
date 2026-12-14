---
title: Jeu 2D en pixel art (C++)
card_title: Jeu 2D pixel art (C++)
kind: Projet scolaire · 2 personnes · 1re année · 2024–25
tags: C++, SDL2, Logique de jeu
facts:
  Catégorie: Scolaire (binôme, BUT1 semestre 1)
  Technologies: C++, SDL2, SDL_image
  Période: octobre 2024 – janvier 2025
gallery:
  - ![Partie en cours](2DGame_gameing.webp)
  - ![Écran de défaite](2DGame_gameover.webp)
  - ![Écran de victoire et code C++](2DGame_code.webp)
summary: Projet de première année à deux, code écrit surtout par moi : sur une petite base SDL2 donnée par l'enseignant, j'ai conçu les formats du dictionnaire de tuiles et des niveaux, et écrit le jeu en C++ : déplacements et collisions, pièces, ennemis qui poursuivent, victoire et défaite.
---

Un projet de BUT1 à deux. L'enseignant a donné une petite base autour de SDL2 : la fenêtre, l'affichage des sprites, les touches du clavier et l'horloge du jeu. J'ai écrit presque tout le jeu lui-même en C++.

![Partie en cours](2DGame_gameing.webp "Le niveau : une pièce faite de tuiles de 16×16, avec des pièces à ramasser, un squelette et un fantôme.")

## Ce que j'ai fait

- **Niveaux pilotés par les données** : un fichier dictionnaire de tuiles (85 tuiles : nom, position sur la planche de sprites, propriété comme mur ou pièce) et un fichier de niveau qui liste les objets et leur case. Le jeu lit les deux ; les noms sont trouvés par recherche dichotomique.
- **Cinq classes aux rôles clairs** : tuile, dictionnaire, objet, niveau et personnage.
- **Déplacements et collisions** : le joueur avance case par case ; les murs viennent de la propriété des tuiles, pas du code.
- **Règles du jeu** : on ramasse et on compte les pièces ; quand il n'en reste plus, on gagne. Si un ennemi vous touche, c'est perdu.
- **Ennemis** : un squelette et un fantôme poursuivent le joueur de deux façons (d'abord à l'horizontale ou d'abord à la verticale) ; on peut changer leur vitesse et leur façon de bouger. C'est une poursuite simple, sans recherche de chemin.
- **Animation de marche** dans les quatre directions à partir de la planche de sprites.

![Écran de défaite](2DGame_gameover.webp "Touché par un ennemi : game over.")

C'était ma première boucle de jeu (événements, mise à jour, affichage) et la première fois que je découpais un programme C++ en plusieurs classes.

![Écran de victoire et code C++](2DGame_code.webp "L'écran de victoire à côté du code C++ et de la console.")
