---
title: VRCX-jirai · Community Edition
kind: Personal project · 1,000+ users · 2026
tags: Vue, Electron, SQLite, Rust, Tauri, Data Analysis
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 8
  fullstack: 5
  xr: 5
facts:
  Category: Personal
  Stack: Vue, Electron, SQLite → Rust, Tauri, React
  Based on: VRCX (open source, 2,000+ GitHub stars)
  Maintained: Mar 2026 – today
links:
  - [GitHub](https://github.com/FuLuTang/VRCX-jirai)
gallery:
  - ![Real interface (names blurred)](jirai_app.webp)
stats:
  - 1,000+ | users | users
  - 2–5% | of the original app's user base | chart
summary: Took a mature open-source app, found the questions its users could not answer, and built the analytics for them; shipped and maintained it for 1,000+ users, then ported it to the upstream rewrite.
points:
  - Mapped the original database before adding history tables and analysis views, without touching existing data
  - Inferred relationships from incomplete public logs: weighted scoring, debouncing, and an explicit "unknown" state
cover:
  - jirai_app.webp
---

VRCX is an open-source desktop companion for VRChat players. It logs locally when friends come online, join rooms or edit their bio. The data was already there, but the original app only listed it line by line. My fork turns those logs into pages that answer real questions, and I release, maintain and merge upstream updates myself.

![Real interface (names blurred)](jirai_app.webp "Real running interface, names and avatars blurred")

## Finding the need: the data existed, the questions did not get answers

Users kept asking things like "do these two people often play together?", "what did they change in their bio?", "how long are they actually online in each status?". The raw logs could not answer that. I turned each question into a page:

- pick two people and list every time they were in the same room;
- bio history as a Git-style line diff, with edits inside 24 hours merged into one;
- status share computed on online time only, offline time excluded.

None of this changed what the app is for. It reused existing data, so users could switch without losing anything.

## Reading a mature codebase before extending it

The original is a multi-year, multi-maintainer project (Vue + Electron + SQLite). Before writing features I documented its database as conceptual and relational models (MCD / ERD), with where each table comes from and when it refreshes.

![Database diagram](jirai_erd.svg "Relational diagram drawn from the original database")

New data lives in new tables (for example a history table for mutual friends); original tables stay untouched, so users can always go back. I also pointed the updater to my own releases, with CI building them.

When the upstream maintainer rewrote the app in Rust (VRCX-0), I ported the features feature by feature to Rust + Tauri + React, merging upstream only at tagged releases and regenerating bindings and tests after each merge.

## Making decisions with incomplete data

Public logs are noisy: privacy statuses hide locations, and the API changes. The algorithms treat that as normal input:

- **Debouncing**: two people count as "arriving together" only if they join the same room within 3 minutes;
- **Weighted scoring**: relationship suggestions weight room types (friends 1.8×, friends+ 1.2×, public 0.5×) and use the real time span of meetings;
- **No penalty for what is invisible**: private users and non-friends get no absence penalty; simultaneous joins that cannot be told apart are marked "unknown" instead of guessed;
- **Data cleaning**: after an API change, a missing bio field was being saved as "bio cleared". I fixed the write path and added automatic detection and cleanup of the burst of false records (with unit tests).

On privacy, users of the fork join a public group, so anyone can see who may be logging them; a private status turns the core features off.

<!-- TODO 截图（之后补，打码玩家名/头像/世界名/简介/房间号/UID）：双人共同实例页、简介差异视图、共同好友关系图、灯色占比图。 -->
