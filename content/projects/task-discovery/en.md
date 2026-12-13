---
title: Task Discovery (DeepSeek Harness plugin)
card_title: Task Discovery
kind: Personal · Open source (MIT)
tags: LLM Agents, Node.js, React, Plugin
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 4.5
  ai: 3.5
facts:
  Category: Personal, open source (MIT)
  Stack: Node.js, React, JavaScript
  Tests: 476 automated tests
  Status: Used daily by me
links:
  - [GitHub](https://github.com/FuLuTang/dsh-task-discovery)
gallery:
  - ![New suggestions above the input box](suggestions-new.gif)
  - ![Quiet state when nothing needs doing](suggestions-quiet.gif)
  - ![Channel panel](channels.png)
cover:
  - suggestions-new.gif
  - channels.png
  - suggestions-quiet.gif
summary: A plugin for an agent app that watches my mail, Moodle, GitHub and other channels, and suggests the 3 things most worth doing, right above the input box.
points:
  - Cheap scripts check each channel; an agent is woken only when something changed
  - Sandbox, command allow-list and a daily call budget; 476 tests
---

A plugin for DeepSeek Harness, an agent app I use every day. It is inspired by the "personalised suggestions" of ChatGPT: instead of waiting for me to ask, it looks at my channels and proposes up to 3 tasks above the input box.

## How it works

- **Channels**: mail, Moodle, GitHub, Bilibili, WhatsApp, Google Drive, notes… Each channel has a small check script that does not call any model.
- **Wake only on change**: when a script sees something new, it wakes a channel agent running on a cheap model; a main agent then ranks the results.
- **Safety and cost**: scripts run in a sandbox with a command allow-list, and there is a daily budget of model calls (300 by default).
- **Feedback loop**: clicks, dismissals and 👎 are sent back so the next suggestions get better.
- **Storage**: JSON files written atomically (temp file, fsync, rename); a damaged file switches to read-only instead of losing data.

## Numbers

- About 35,000 hand-written lines (host, client, tests), 476 automated tests passing.
- Interface in 8 languages.
