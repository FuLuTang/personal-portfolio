---
title: 4Quadrants (iOS)
kind: Personal · On the App Store
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 9
  fullstack: 6
facts:
  Category: Personal
  Stack: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  Status: Published on the App Store (public beta)
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![Task app showing the four urgency and importance categories](task_ios_4categories.webp)
  - ![Task app ranking view](task_ios_classement.webp)
  - ![SwiftUI source code of the task app](task_ios_code.webp)
summary: Eisenhower-matrix task manager published on the App Store; SwiftUI + SwiftData with widgets and Live Activities. The development version syncs both ways with Microsoft To Do.
cover:
  - task_ios_4categories.webp
  - task_ios_classement.webp
  - task_ios_code.webp
---

A task manager that sorts tasks into four quadrants by importance and urgency. I built it alone in SwiftUI, and it is published on the App Store (iPhone / iPad, Chinese and English).

## Features

- Automatic quadrant from importance and due date; dragging a task to another quadrant adjusts its importance and urgency threshold.
- Quadrant overview, list, and a 24-hour daily timeline (long-press to drag out a block, snapping to 30 minutes).
- Home-screen widgets (tasks can be completed from the widget) and Live Activities on the lock screen / Dynamic Island.
- Local storage with SwiftData, shared with the widgets through an App Group.

## Development version (not yet on the store)

- **Two-way sync with Microsoft To Do**: sign-in with MSAL, incremental pulls through the Graph delta API; local changes go through an offline queue, only changed fields are sent, conflicts are handled with ETags, and unknown fields are kept untouched.
- A macOS version, with a to-do note that can float on the desktop.
