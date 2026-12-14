---
title: Katamari-style VR game (in progress)
card_title: VR rolling-ball game
kind: Personal project · VR game, in progress · 2026
tags: Unity, C#, VR, Multiplayer, AI agents
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 4
  ai: 5
  xr: 1
facts:
  Category: Personal
  Stack: Unity 2022.3, C#
  Platform: VRChat (PC VR and desktop)
  Status: In development, not published yet
gallery:
  - ![In game: the ball picking up objects](katamari_play.webp)
  - ![Unity editor: the project in progress](katamari_editor.webp)
cover:
  - katamari_play.webp
  - katamari_editor.webp
summary: A rolling-ball game you play in VR, inspired by Katamari Damacy: I designed it for comfort in VR and tuned the game feel against data from the original. The whole development is done by AI agents I direct, which drive Unity through MCP.
points:
  - Built for VR: ride-the-ball view, a hint that follows your head, laser-pointer panels, comfort options
  - Game feel tuned from the original: dash, pickup sounds, item names
---

A personal project: a rolling-ball game inspired by Katamari Damacy, made to be played in VR. You ride and push a ball; it picks up everything smaller than itself and keeps growing. What I care about is that it feels good in a headset, not just on a screen.

![In game: the ball picking up objects](katamari_play.webp "In game: the ball has already picked up scissors and a water gun. The scenery here is temporary reference art for development; it will not be published and will be replaced with original art.")

## Made for VR

- **Comfortable view**: you stand behind the ball as if you were pushing it; the view stays centred on the ball, and the camera never turns your head for you if you switch on "reduce auto-rotation".
- **Information where you look**: the direction hint and the name of the last object picked up follow your head left and right with a small delay, at a fixed size, instead of floating in the world.
- **VR menus**: the lobby boards (levels, help, settings) are real VR panels used with a laser pointer.
- **Feedback**: each pickup plays a sound and a short controller vibration.

## Game feel from the original

Instead of guessing, I studied how the official remaster works and took its rules and values: how the dash charges and stops, two layers of pickup sounds (one for rolling something in, one for the object itself), and the names of the objects in Chinese, English and Japanese. Each value says where it comes from.

## Multiplayer

A duel mode for two players: shared score, eating the other ball, respawn. It works in the simulator; tests with several real players are still to do.

## How I build it

I lead the project and make the design decisions; the code is written by AI agents I direct. I split the work between agents for research, implementation and Unity operation; they drive the Unity editor through MCP for Unity, and every change goes through automated compile and test checks before I try it in VR.

![Unity editor: the project in progress](katamari_editor.webp "The Unity editor during development. On the right, the MCP for Unity panel the AI agents use to drive the editor.")

## Status

Not published yet. Tests with several real players online are still to do.
