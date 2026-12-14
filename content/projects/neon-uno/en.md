---
title: NEON-UNO
kind: School project · Team · 2026
tags: Vue 3, Node.js, Socket.io, Real-time multiplayer
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 7
  fullstack: 3
  xr: 2
facts:
  Category: School (team project)
  Stack: Vue 3, Vite, Node.js, Express, Socket.io
  Players: Phones as controllers, big screen as the arena, two teams at once
links:
  - [GitHub](https://github.com/yassine9-1/neon_uno)
gallery:
  - ![A round on the big screen](neon_uno_play.gif)
  - ![Lobby with QR code and teams](neon_uno_lobby.webp)
  - ![Blue team wins](neon_uno_victory.webp)
cover:
  - neon_uno_play.webp
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: A party game for one room: phones become controllers, the big screen is the arena, and two teams play all at once. The challenge is keeping every phone and the screen in sync in real time.
points:
  - Many devices at once: every card and every shake shows up on the big screen instantly
  - My part: the lobby and teams, the card effects on the big screen, and computer players to fill empty seats
---

A local party game inspired by UNO. A projector or big screen is the shared arena; each player scans a QR code and their phone becomes the controller. There are no turns: everyone in the two teams plays at the same time, and the first valid card scores.

![Lobby with QR code and teams](neon_uno_lobby.webp "The lobby on the big screen: players scan the QR code with their phone and are split into two teams.")

## Why it is fun in a room

- No waiting for your turn: the whole room plays at once, so the screen keeps moving.
- The phone is more than a button: shake it to draw, and shake it fast when a random "virus" appears, or you draw 2 cards.
- Team moves: a Skip or Reverse freezes the whole other team for a few seconds.

![A round on the big screen](neon_uno_play.gif "A round on the big screen: computer players in two teams, a +4 bursting in rainbow particles, scores flying up, the tug-of-war bar at the top.")

## What made it hard

Many phones play at the same moment, and the big screen has to show the result right away and fairly. Phones and the screen talk to a Node.js server over Socket.io, which decides which card counts and sends the new state to everyone.

## My part

- The lobby: join by QR code, balanced teams.
- The big-screen side of the game: card effects, score animations and card art, so that the room can follow what happens from far away.
- Computer players (rule-based, not AI) to fill empty seats when there are not enough people.

![Blue team wins](neon_uno_victory.webp "End of a round: the blue team reaches 100 points first.")
