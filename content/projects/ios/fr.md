---
title: 4Quadrants (iOS)
kind: Projet perso · Sur l'App Store · 2026
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
facts:
  Catégorie: Personnel
  Technologies: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  Statut: Version 1.0 sur l'App Store (décembre 2026)
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![Captures de l'App Store : tableau des quatre cases, planning du jour, iPad](ios_store_overview.webp)
summary: App de gestion des tâches basée sur la matrice d'Eisenhower, version 1.0 sur l'App Store ; SwiftUI + SwiftData, widgets, activités en direct et synchronisation avec Microsoft To Do.
---

Une app qui range les tâches en quatre cases selon leur importance et leur urgence. Je l'ai développée seul en SwiftUI. La version 1.0 est sur l'App Store, pour iPhone et iPad, en chinois et en anglais. Une première version existait depuis mars 2026, mais pas en Europe ni en Chine.

![Captures de l'App Store : tableau des quatre cases, planning du jour, iPad](ios_store_overview.webp "Captures de la page App Store : le tableau des quatre cases, le planning du jour et l'affichage sur iPad.")

## Fonctions

- Classement automatique selon l'importance et la date limite ; quand on glisse une tâche dans une autre case, son importance et son seuil d'urgence s'adaptent. On choisit combien de temps avant la date limite une tâche devient urgente.
- Vue des quatre cases, liste, et planning de la journée sur 24 h (appui long pour créer un bloc, aimanté par tranches de 30 min).
- Widgets pour les quatre cases, les tâches d'une case et le planning du jour, sur l'écran d'accueil et l'écran verrouillé ; activités en direct sur l'écran verrouillé et la Dynamic Island avec le planning en frise.
- Fonctionne en local sans compte ; données stockées avec SwiftData et partagées avec les widgets par un App Group.

## Synchronisation avec Microsoft To Do

- En option : on connecte un compte Microsoft dans les réglages.
- Connexion avec MSAL, récupération des changements avec l'API delta de Graph ; les modifications locales passent par une file hors ligne, seuls les champs modifiés sont envoyés, les conflits sont gérés avec les ETag, et les champs inconnus sont conservés tels quels.

## En développement

- Version macOS, avec une note de tâches qui peut flotter sur le bureau.
