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
summary: Un jeu de boule qui roule, à jouer en VR, inspiré de Katamari Damacy : je l'ai conçu pour être confortable en VR et j'ai réglé les sensations à partir des données du jeu original. Tout le développement est fait par des agents IA que je dirige, qui pilotent Unity via MCP.
points:
  - Pensé pour la VR : vue derrière la boule, indication qui suit la tête, panneaux au pointeur laser, options de confort
  - Sensations réglées d'après l'original : sprint, sons, noms des objets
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

Je dirige le projet et je prends les décisions de conception ; le code est écrit par des agents IA que je dirige. Je répartis le travail entre des agents pour la recherche, le code et la manipulation d'Unity ; ils pilotent l'éditeur via MCP for Unity, et chaque changement passe des vérifications automatiques de compilation et de tests avant que je l'essaie en VR.

![Éditeur Unity : le projet en cours](katamari_editor.webp "L'éditeur Unity pendant le développement. À droite, le panneau MCP for Unity que les agents IA utilisent pour piloter l'éditeur.")

## Statut

Pas encore publié. Les tests avec plusieurs vrais joueurs en ligne restent à faire.
