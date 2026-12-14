---
title: VRCX-jirai · version communautaire
kind: Projet perso · 1 000+ utilisateurs · 2026
tags: Vue, Electron, SQLite, Rust, Tauri, Analyse de données
facts:
  Catégorie: Personnel
  Technologies: Vue, Electron, SQLite → Rust, Tauri, React
  Basé sur: VRCX (open source, plus de 2 000 étoiles GitHub)
  Maintenu: mars 2026 – aujourd'hui
links:
  - [GitHub](https://github.com/FuLuTang/VRCX-jirai)
gallery:
  - ![Interface réelle (noms floutés)](jirai_app.webp)
stats:
  - 1 000+ | utilisateurs | users
  - 2–5 % | de la base d'utilisateurs de l'app d'origine | chart
summary: Sur un logiciel open source déjà mûr, j'ai repéré les questions des utilisateurs sans réponse et j'ai ajouté l'analyse pour y répondre ; publié et maintenu pour plus de 1 000 utilisateurs, puis porté sur la nouvelle version en Rust.
points:
  - Schéma de la base d'origine d'abord, puis nouvelles tables d'historique sans toucher aux données existantes
  - Déduire des relations à partir de journaux incomplets : score pondéré, délai de 3 minutes, état « inconnu »
---

VRCX est un outil open source pour les joueurs de VRChat. Il enregistre en local quand les amis se connectent, entrent dans un salon ou changent leur bio. Les données existaient déjà, mais l'outil original les affichait seulement ligne par ligne. Ma version transforme ces journaux en pages qui répondent à de vraies questions. Je publie, je maintiens et je fusionne moi-même les mises à jour d'origine.

![Interface réelle (noms floutés)](jirai_app.webp "Interface réelle, noms et avatars floutés")

## Trouver le besoin : les données sont là, pas les réponses

Les joueurs demandaient souvent : « est-ce que ces deux personnes jouent souvent ensemble ? », « qu'est-ce qui a changé dans sa bio ? », « combien de temps est-il vraiment en ligne dans chaque statut ? ». Les journaux bruts ne répondaient pas. J'ai fait une page par question :

- choisir deux personnes et voir toutes les fois où elles étaient dans le même salon ;
- historique de bio en différences ligne par ligne, comme Git ; les changements en moins de 24 h sont regroupés ;
- part de chaque statut calculée seulement sur le temps en ligne.

L'usage de l'outil reste le même : on réutilise les données existantes, donc on peut passer à cette version sans rien perdre.

## Comprendre une grosse base de code avant d'ajouter

Le projet original existe depuis des années, avec plusieurs mainteneurs (Vue + Electron + SQLite). Avant de coder, j'ai décrit sa base de données avec un MCD et un schéma relationnel : d'où vient chaque table, quand elle se met à jour.

![Schéma de la base](jirai_erd.svg "Schéma relationnel de la base d'origine")

Les nouvelles données vont dans de nouvelles tables ; les tables d'origine ne changent pas, on peut revenir à l'outil original à tout moment. La mise à jour automatique pointe vers mes propres versions, construites par la CI.

Quand le mainteneur a réécrit l'outil en Rust (VRCX-0), j'ai porté les fonctions une par une vers Rust + Tauri + React. Je fusionne seulement les versions publiées, puis je régénère les liaisons et je relance les tests.

## Décider avec des données incomplètes

Les journaux publics sont imparfaits : un statut privé cache la position, et l'API change. Les algorithmes acceptent ça comme une entrée normale :

- **Délai** : deux personnes « arrivent ensemble » seulement si elles entrent dans le même salon à moins de 3 minutes d'écart ;
- **Score pondéré** : les suggestions de relation donnent un poids selon le type de salon (amis 1,8×, amis+ 1,2×, public 0,5×) ;
- **Pas de pénalité pour ce qu'on ne voit pas** : un cas impossible à trancher est marqué « inconnu », sans deviner ;
- **Nettoyage** : après un changement d'API, une bio absente était enregistrée comme « bio vidée ». J'ai corrigé l'écriture et ajouté un nettoyage automatique des faux enregistrements apparus en série (avec tests unitaires).

Pour la vie privée, les utilisateurs de cette version rejoignent un groupe public : chacun peut voir qui peut l'enregistrer, et un statut privé désactive les fonctions principales.

<!-- TODO 截图（之后补，打码玩家名/头像/世界名/简介/房间号/UID）：双人共同实例页、简介差异视图、共同好友关系图、灯色占比图。 -->
