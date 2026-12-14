---
title: 4Quadrants (iOS)
kind: Personal project · On the App Store · 2026
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 3
  fullstack: 4
facts:
  Category: Personal
  Stack: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  Status: Version 1.0 on the App Store (December 2026)
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![App Store screenshots: quadrant board, daily timeline, iPad](ios_store_overview.webp)
summary: Eisenhower-matrix task manager, version 1.0 on the App Store; SwiftUI + SwiftData, widgets, Live Activities and two-way sync with Microsoft To Do.
cover:
  - ios_store_board.webp
  - ios_store_ipad.webp
  - ios_store_timeline.webp
---

A task manager that sorts tasks into four quadrants by importance and urgency. I built it alone in SwiftUI. Version 1.0 is on the App Store for iPhone and iPad, in Chinese and English. An early version had been available since March 2026, but not in Europe or China.

![App Store screenshots: quadrant board, daily timeline, iPad](ios_store_overview.webp "Screenshots from the App Store page: the quadrant board, the daily timeline, and the iPad layout.")

## Features

- Automatic quadrant from importance and due date; dragging a task to another quadrant adjusts its importance and urgency threshold. You choose how long before the due date a task becomes urgent.
- Quadrant overview, list, and a 24-hour daily timeline (long-press to drag out a block, snapping to 30 minutes).
- Widgets for the quadrants, quadrant tasks and today's schedule, on the home screen and lock screen; Live Activities on the lock screen and Dynamic Island show the schedule as a timeline.
- Works locally without an account; data is stored with SwiftData and shared with the widgets through an App Group.

## Sync with Microsoft To Do

- Optional: connect a Microsoft account in the settings.
- Sign-in with MSAL, incremental pulls through the Graph delta API; local changes go through an offline queue, only changed fields are sent, conflicts are handled with ETags, and unknown fields are kept untouched.

## In development

- A macOS version, with a to-do note that can float on the desktop.
