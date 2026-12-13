---
title: Jeu 3D multijoueur de boule qui roule (en cours)
card_title: Jeu 3D multijoueur
kind: Personnel · En cours
tags: Unity, C#, Multijoueur, Agents IA
facts:
  Catégorie: Personnel
  Technologies: Unity 2022.3, C#
  Plateforme: VRChat
  Statut: En développement, pas encore publié
gallery:
  - ![En jeu : la boule ramasse des objets](katamari_play.webp)
  - ![Éditeur Unity : le projet en cours](katamari_editor.webp)
cover:
  - katamari_play.webp
  - katamari_editor.webp
summary: Un jeu 3D multijoueur que je développe seul avec Unity : on fait rouler une boule qui ramasse des objets et grandit. Développé avec des agents IA qui pilotent l'éditeur Unity via MCP.
points:
  - Physique de la boule, ramassage et croissance, mode duel multijoueur (en test)
  - Environ 500 commits, 800+ tests, 12 optimisations de performance
---

Projet personnel : un jeu 3D multijoueur développé avec Unity, inspiré de Katamari Damacy. On fait rouler une boule, elle ramasse des objets et grandit. Ce qui m'intéresse surtout, c'est la sensation de jeu et l'interaction, plus que copier le jeu original.

![En jeu : la boule ramasse des objets](katamari_play.webp "En jeu : la boule a déjà ramassé des ciseaux et un pistolet à eau.")

## Ce qui est fait

- Déplacement et contact de la boule, ramassage des objets, croissance.
- Un lobby qui mène aux niveaux.
- Un mode duel à deux joueurs : score partagé, manger l'autre boule, réapparition. Testé pour l'instant dans le simulateur, pas encore avec plusieurs vrais clients.
- 12 optimisations de performance (chargement des zones selon la position, LOD, GPU instancing…). Dans l'éditeur, le niveau le plus lourd est passé de 25–31 ms à 12–16 ms par image.

## Comment je travaille

Je fais la conception, les choix et la validation ; des agents IA écrivent une grande partie du code. Ils pilotent l'éditeur Unity via MCP for Unity, et une vérification de compilation à distance prend environ 8 secondes. Le projet compte environ 500 commits et plus de 800 tests automatisés (tests Unity et outils Python).

![Éditeur Unity : le projet en cours](katamari_editor.webp "L'éditeur Unity pendant le développement. À droite, le panneau MCP for Unity que les agents IA utilisent pour piloter l'éditeur.")

## Statut

Pas encore publié. Les tests avec plusieurs vrais joueurs en ligne restent à faire.
