---
title: Jeu VR façon Katamari (en cours)
card_title: Jeu VR de boule qui roule
kind: Projet perso · Jeu VR en cours · 2026
tags: Unity, C#, VR, Multijoueur, Agents IA
facts:
  Catégorie: Personnel
  Technologies: Unity 2022.3, C#
  Plateforme: VRChat (PC VR et bureau)
  Statut: En développement, pas encore publié
gallery:
  - ![En jeu : la boule ramasse des objets](katamari_play.webp)
  - ![Éditeur Unity : le projet en cours](katamari_editor.webp)
cover:
  - katamari_play.webp
  - katamari_editor.webp
summary: Un jeu de boule qui roule, à jouer en VR, inspiré de Katamari Damacy. J'ai conçu l'architecture et les systèmes, rendu le jeu confortable en VR et réglé les sensations à partir des valeurs de l'original ; des agents IA qui pilotent Unity via MCP accélèrent l'implémentation, et je relis chaque changement avant de le tester en VR.
points:
  - Pensé pour la VR : vue derrière la boule, indication qui suit la tête, panneaux au pointeur laser, options de confort
  - Sensations réglées d'après l'original : sprint, sons, noms des objets
  - Mon rôle : architecture, confort VR, réglages et relecture ; la plupart du code est écrit par des agents IA
---

Projet personnel : un jeu de boule qui roule, inspiré de Katamari Damacy, fait pour être joué en VR. On se tient derrière la boule et on la pousse ; elle ramasse tout ce qui est plus petit qu'elle et grandit. Ce qui compte pour moi, c'est qu'on se sente bien avec un casque, pas seulement devant un écran.

![En jeu : la boule ramasse des objets](katamari_play.webp "En jeu : la boule a déjà ramassé des ciseaux et un pistolet à eau. Les décors sont des éléments de référence temporaires pour le développement ; ils ne seront pas publiés et seront remplacés par des créations originales.")

## Pensé pour la VR

- **Vue confortable** : on est derrière la boule, comme si on la poussait ; la vue reste centrée sur la boule, et avec l'option « réduire la rotation automatique », la caméra ne tourne pas la tête à votre place.
- **L'information là où on regarde** : l'indication de direction et le nom du dernier objet ramassé suivent la tête de gauche à droite avec un petit retard, à taille fixe.
- **Menus VR** : les panneaux du lobby (niveaux, aide, réglages) sont de vrais panneaux VR, utilisés avec un pointeur laser.
- **Retour** : chaque objet ramassé donne un son et une petite vibration de la manette.

## Les sensations de l'original

Au lieu de deviner, j'ai étudié comment fonctionne le remaster officiel et j'ai repris ses règles et ses valeurs : comment le sprint se charge et s'arrête, deux couches de sons (le son du ramassage et celui de l'objet), et les noms des objets en chinois, anglais et japonais. Chaque valeur indique sa source.

## Multijoueur

Un mode duel à deux : score partagé, manger l'autre boule, réapparition. Il marche dans le simulateur ; les tests avec plusieurs vrais joueurs restent à faire.

## Comment je travaille

Ma part, c'est l'architecture et la conception des systèmes, les choix pour le confort en VR, et le travail sur les valeurs du jeu original, que je règle jusqu'à ce que les sensations soient justes. Pour l'implémentation, j'utilise des agents IA qui pilotent l'éditeur Unity via MCP for Unity : ils écrivent la plupart du code, d'après ma conception. Je relis chaque changement, et rien n'est validé avant de compiler, de passer les tests automatiques et de marcher quand je l'essaie moi-même avec un casque.

![Éditeur Unity : le projet en cours](katamari_editor.webp "L'éditeur Unity pendant le développement. À droite, le panneau MCP for Unity que les agents IA utilisent pour piloter l'éditeur.")

## Statut

Pas encore publié. Les tests avec plusieurs vrais joueurs en ligne restent à faire.
