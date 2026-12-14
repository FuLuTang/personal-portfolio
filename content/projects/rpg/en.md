---
title: 2D pixel-art game in C++
card_title: 2D pixel-art game (C++)
kind: School project · 2 people · 1st year · 2024–25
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
summary: First-year pair project, code mostly written by me: on a small SDL2 base from the instructor, I designed the tile dictionary and level file formats and wrote the game in C++: movement and collisions, coins, chasing enemies, win and loss.
cover:
  - 2DGame_gameing.webp
  - 2DGame_gameover.webp
  - 2DGame_code.webp
---

A first-year (BUT1) project for two. The instructor gave a small base that wraps SDL2: the window, drawing sprites, keyboard events and the game clock. I wrote almost all of the game itself in C++.

![Gameplay](2DGame_gameing.webp "The level: a room made of 16×16 tiles, with coins to collect, a skeleton and a ghost.")

## What I built

- **Data-driven levels**: a tile dictionary file (85 tiles: name, position on the sprite sheet, and a property such as wall or coin) and a level file listing objects and their cells. The game reads both; names are found with a binary search.
- **Five classes with clear roles**: tile, dictionary, object, level and character.
- **Movement and collisions**: the player moves cell by cell; walls come from the tile property, not from the code.
- **Game rules**: coins are picked up and counted; when none are left, you win. If an enemy touches you, it is game over.
- **Enemies**: a skeleton and a ghost chase the player with two different patterns (horizontal first or vertical first); their speed and pattern can be changed. They chase in a simple way, without path-finding.
- **Walking animation** in four directions from the sprite sheet.

![Game over screen](2DGame_gameover.webp "Touched by an enemy: game over.")

It was my first game loop (events, update, drawing) and my first time splitting a C++ program into several classes.

![Win screen and C++ code](2DGame_code.webp "The win screen next to the C++ source and the console output.")
