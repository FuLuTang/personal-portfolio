---
title: Task Discovery (DeepSeek Harness plugin)
card_title: Task Discovery
kind: Personal · Open source (MIT)
tags: LLM Agents, Node.js, React, Plugin
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 4
  ai: 3
  fullstack: 6
facts:
  Category: Personal, open source (MIT)
  Stack: Node.js, React, JavaScript
  Tests: 476 automated tests
  Status: Used daily by me
links:
  - [GitHub](https://github.com/FuLuTang/dsh-task-discovery)
gallery:
  - ![New suggestions above the input box](suggestions-new.gif)
  - ![Suggestions above the composer in an existing conversation](suggestions-row.gif)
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

*Save Your Attention.*

A plugin for DeepSeek Harness, an agent app I use every day.

## A proactive plugin

Inspired by a ChatGPT Plus/Pro perk: **personalized homepage suggestions**.

The plugin looks for every channel inside DSH and on my machine that it can get information from, reads them (read-only) and keeps watch, to find the work I have not noticed yet.

## What it looks like

![New conversation page with suggestions above the input box](suggestions-new.gif "On the start page: the 3 most important things for the current workspace. When the workspace has little of its own, global items fill in.")

![Suggestions above the composer in an existing conversation](suggestions-row.gif "In an existing conversation, suggestions sit just above the composer.")

![Suggestions fold away while typing](suggestions-quiet.gif "Once you get to work, it steps aside.")

## Any channel

A channel can be anything the machine can get information from: a mail plugin, a calendar, a cloud drive, GitHub CLI, Moodle, WhatsApp, another MCP server… When it starts, the agent tries to find channels on its own.

![The channels panel](channels.png "The channels panel on the plugin's page: one card per channel, showing how its last check went. Switch it on or off, edit it, or have it check right away.")

## How it works

```mermaid
flowchart BT
  M--> |works out| U["💡<br>Suggestions<br>above the composer"]
  CH <--> M(("Main conversation"))
  subgraph CH["-- Channels --<br>connectors and tools in DSH and on this machine"]
    direction TB
    A["📧 Mail"]
    B["📅 Calendar"]
    C["☁️ Cloud drive"]
    D["🐙 GitHub CLI"]
    G["🔌 Other MCP servers"]
    F["…and more"]
  end
```

A **channel** is one place the plugin watches. Each channel has a check script that runs on a schedule without any model; only when it notices a change does it wake the channel's agent (on a cheap model) to read it and report what matters.

The **main conversation** ties the channels together. It keeps track of projects, plans and deadlines, and puts the few things most worth doing above the composer, preferring things where several sources line up, something is missing or a deadline is near. It also finds new channels, writes their check scripts, tests them and turns them on.

## Safety and cost

- Scripts run in a sandbox, and commands only run if they match an allow-list.
- Model calls are limited per day (300 by default); a check that finds nothing costs nothing.
- Clicks, dismissals and 👎 are sent back, so the next suggestions get better.
- Storage is plain JSON written atomically; a damaged file switches to read-only instead of losing data.

## Numbers

- About 35,000 hand-written lines (host, client, tests), 476 automated tests passing.
- Interface in 8 languages.
