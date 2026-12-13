---
title: Multiplayer 3D rolling-ball game (in progress)
card_title: Multiplayer 3D game
kind: Personal · In progress
tags: Unity, C#, Multiplayer, AI agents
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 3
  ai: 5
  xr: 1
facts:
  Category: Personal
  Stack: Unity 2022.3, C#
  Platform: VRChat
  Status: In development, not published yet
gallery:
  - ![In game: the ball picking up objects](katamari_play.webp)
  - ![Unity editor: the project in progress](katamari_editor.webp)
cover:
  - katamari_play.webp
  - katamari_editor.webp
summary: A multiplayer 3D game I build alone with Unity: roll a ball that picks up objects and grows. Built with AI agents that drive the Unity editor through MCP.
points:
  - Ball physics, pick-up and growth, a multiplayer duel mode (in testing)
  - About 500 commits, 800+ tests, 12 performance optimisations
---

A personal project: a multiplayer 3D game made with Unity, inspired by Katamari Damacy. You roll a ball, it picks up objects, and it grows. I care most about how it feels to play, more than copying the original game.

![In game: the ball picking up objects](katamari_play.webp "In game: the ball has already picked up scissors and a water gun.")

## What is built

- Ball movement and contact, picking up and attaching objects, growth.
- A lobby that leads to the levels.
- A duel mode for two players: shared score, eating the other ball, respawn. Tested in the simulator so far, not yet with several real clients.
- 12 performance optimisations (loading areas by position, LOD, GPU instancing…). In the editor, the heaviest level went from 25–31 ms to 12–16 ms per frame.

## How I work on it

I design, decide and review; AI agents do much of the writing. They drive the Unity editor through MCP for Unity, and a remote compile check runs in about 8 seconds. The project has about 500 commits and 800+ automated tests (Unity edit-mode tests and Python tools).

![Unity editor: the project in progress](katamari_editor.webp "The Unity editor during development. On the right, the MCP for Unity panel the AI agents use to drive the editor.")

## Status

Not published yet. Tests with several real players online are still to do.
