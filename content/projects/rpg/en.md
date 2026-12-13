---
title: 2D RPG Game
kind: School · pair project · BUT1
tags: C++, SDL2, Game logic
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 9
  xr: 3
facts:
  Category: School (pair project, BUT1 semester 1)
  Stack: C++, SDL2, SDL_image
  Period: October 2024 – January 2025
gallery:
  - ![Gameplay](2DGame_gameing.webp)
  - ![Game Over Screen](2DGame_gameover.webp)
  - ![Code Snippet](2DGame_code.webp)
summary: As a pair, we wrote all the game logic of a 2D pixel-art adventure game in C++, on top of a small SDL2 base provided by the teacher.
cover:
  - 2DGame_gameing.webp
  - 2DGame_gameover.webp
  - 2DGame_code.webp
---

First-semester BUT1 project, done in a pair. The teacher provided a small base that wraps the SDL2 window, images and keyboard events; we wrote the game itself in C++ on top of it.

## What we wrote

- Loading levels and the item dictionary from text files; a tile map with walkable and blocked cells.
- Character movement, walking animation and collision detection.
- Enemies (skeleton, ghost) that move on their own, with adjustable speed and movement mode, beyond what the assignment asked.
- Picking up items: you win when everything is collected and lose if an enemy touches you.

![Gameplay](2DGame_gameing.webp "Gameplay: a tile-map room with coins, a skeleton and a ghost") ![Game over screen](2DGame_gameover.webp "Game over screen after an enemy touches the player")

This project was my first contact with a game loop, sprite animation and collision checks, and it taught me to organise a C++ program into several classes.

![BRAVO screen and C++ code](2DGame_code.webp "The BRAVO screen when the level is cleared, next to the C++ source and console output in the editor")
