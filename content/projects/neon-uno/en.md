---
title: NEON-UNO
kind: School · Team project
tags: Vue 3, Node.js, Socket.io, AI Bots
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
  - ![Rainbow particle burst on a +4 card](neon_uno_burst.webp)
  - ![Floating score after a card is played](neon_uno_score.webp)
  - ![Lobby with QR code and teams](neon_uno_lobby.webp)
  - ![Blue team wins](neon_uno_victory.webp)
cover:
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: A local multiplayer UNO on a shared big screen: players join with their phones by QR code, two teams play all at once, with AI players of several strengths.
points:
  - 11 merged PRs: move to Vue 3 + Vite, lobby and teams, AI players
  - AI tiers: same colour first, heuristic, 2-step lookahead
---

A local multiplayer game inspired by UNO. A projector or big screen is the shared arena, and each player uses their own phone as a controller: scan a QR code, get placed in the blue or pink team, and everyone plays at the same time. The first valid card scores; the first team to 100 points wins.

![Lobby with QR code and teams](neon_uno_lobby.webp "The lobby on the big screen: players scan the QR code with their phone and are split into two teams.")

## Highlights

- Shake your phone to draw; random "virus" events must be cured by shaking within 5 seconds, or you draw 2 cards.
- Playing Skip / Reverse freezes the whole opposing team for a few seconds.
- Scoring combines hand size, colour variety in the hand, a penalty for playing the same colour in a row, game length and number of players.
- The lobby can balance the teams and add up to 5 AI players.

![Rainbow particle burst on a +4 card](neon_uno_burst.webp) ![Floating score after a card is played](neon_uno_score.webp "Card effects on the big screen: a rainbow burst on a +4, and the score floating up after a valid card.")

## My part

- 11 merged PRs in the team project (5 of them were assigned to the Copilot coding agent, then reviewed and merged by me).
- Led the move of the front end to Vue 3 + Vite; built the lobby and team assignment, the start screen, card animations and card art.
- Wrote the AI players: same colour first, a heuristic based on card priority, and a strongest tier that looks two moves ahead and picks the card with the best points per second.

![Blue team wins](neon_uno_victory.webp "End of a round: the blue team reaches 100 points first.")
