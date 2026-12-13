---
title: 4Quadrants (iOS)
kind: Personnel · Publiée sur l'App Store
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
facts:
  Catégorie: Personnel
  Technologies: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  Statut: Publiée sur l'App Store (bêta publique)
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![Task app showing the four urgency and importance categories](task_ios_4categories.webp)
  - ![Task app ranking view](task_ios_classement.webp)
  - ![SwiftUI source code of the task app](task_ios_code.webp)
summary: App de gestion des tâches basée sur la matrice d'Eisenhower, publiée sur l'App Store ; SwiftUI + SwiftData, widgets et Dynamic Island. La version de dev se synchronise dans les deux sens avec Microsoft To Do.
---

Une app qui range les tâches en quatre cases selon leur importance et leur urgence. Je l'ai développée seul en SwiftUI ; elle est publiée sur l'App Store (iPhone / iPad, en chinois et en anglais).

## Fonctions

- Classement automatique selon l'importance et la date limite ; quand on glisse une tâche dans une autre case, son importance et son seuil d'urgence s'adaptent.
- Vue des quatre cases, liste, et planning de la journée sur 24 h (appui long pour créer un bloc, aimanté par tranches de 30 min).
- Widgets sur l'écran d'accueil (on peut terminer une tâche depuis le widget) et activités en direct sur l'écran verrouillé / Dynamic Island.
- Données stockées en local avec SwiftData, partagées avec les widgets par un App Group.

## Version de développement (pas encore sur le store)

- **Synchronisation dans les deux sens avec Microsoft To Do** : connexion au compte Microsoft avec MSAL, récupération des changements avec l'API delta de Graph ; les modifications locales passent par une file hors ligne, seuls les champs modifiés sont envoyés, les conflits sont gérés avec les ETag, et les champs inconnus sont conservés tels quels.
- Version macOS, avec une note de tâches qui peut flotter sur le bureau.
