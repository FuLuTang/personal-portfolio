---
title: Bridge Bidding Assistant
kind: School project · 9 people · 2026
tags: LLM Agents, Multi-agent orchestration, Evaluation, Vue 3
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 2
  ai: 2
  fullstack: 2
facts:
  Category: School (team of 9, Scrum)
  Role: Owner of the AI bidding agents · main front-end developer
  Stack: Python, FastAPI, Vue 3, Vite, SSE
  Source code: Hosted on the university's GitLab (not public)
gallery:
  - ![The four hands on the deal table](bridge_hands.webp)
  - ![Replay: the four agents bid one by one](bridge_replay.gif)
  - ![Score scale: AI result against the best possible result](bridge_echelle.webp)
  - ![Hovering a bid shows the agent's reasoning](bridge_reasoning.webp)
  - ![The chat assistant answers with cards](bridge_chat.webp)
cover:
  - bridge_hands.webp
  - bridge_echelle.webp
  - bridge_reasoning.webp
  - bridge_chat.webp
  - bridge_replay.webp
summary: I turned the AI bidding into a multi-agent system (4 seat agents plus an orchestrator) and built a reproducible evaluation pipeline to measure and optimise it. I'm also the main front-end developer.
points:
  - 4 seat agents and an orchestrator, information isolation covered by tests
  - Reproducible evaluation: seeded deals compared with the double-dummy optimum
  - First optimisation: model steps per bid 2.05 → 1.13, input tokens −55%
flow:
  - Vue 3 · SSE {live agent trace}
  - Orchestrator {N · E · S · W agents} (core)
  - Agent tools; Double-dummy solver (muted); Rules engine (muted)
flow_arrows: both
---

University team project (9 students, Scrum sprints). The app helps bridge players enter a deal and analyse the bidding.

![The four hands on the deal table](bridge_hands.webp "The deal table: the four hands with their points and shape. Every analysis starts from here.")

## AI bidding agents (my part)

- **Architecture**: my own agent loop and tool registry, working with both OpenAI and Anthropic APIs. Four seat agents are driven by an orchestrator.
- **Information isolation**: only the orchestrator sees all four hands; each seat agent gets its own hand, the public bidding and the vulnerability. A test checks it: if the other three hands change, the request sent to the model for that seat must stay byte-for-byte identical.
- **Fallback**: an illegal bid goes back to the model with the reason, at most twice; after that, the rules engine plays that turn.

![Replay: the four agents bid one by one](bridge_replay.gif "Replay of a bidding: the four seat agents (card characters) bid one after another; the bubble shows the model's own reasoning while it thinks.")

## Measurement and optimisation

- **Evaluation script**: seeded random deals, local double-dummy analysis of the optimal result, and bidding quality measured as the IMP gap to that result. It also records model steps, tokens, cache hits, tool calls and time. Results can be recomputed without calling the model again.
- **Every optimisation is compared before/after on the same deals and documented**, including attempts that didn't help and were rolled back.
- **Round 1**: putting a precomputed analysis into the prompt. On the same 5 deals, model steps per bid 2.05 → 1.13, input tokens 14,902 → 6,715 (−55%). The trade-off: the cache hit rate dropped, so uncached tokens actually rose by about 10%.
- **Round 2**: a "test this bid" tool made everything slower (59% of the time), so round 3 removed it.
- **Final comparison** (15 deals, each played twice): the average gap to the optimum is level with the rules engine (5.53 vs 5.47 IMP), but there are fewer big mistakes (10+ IMP): 7 out of 30, against 10 for the rules engine.

![Score scale: AI result against the best possible result](bridge_echelle.webp "Each deal is compared to the best possible result from double-dummy analysis. Here the AI stopped at 6♣ where 7NT was possible: 830 points, about 13 IMP, lost.")

## Making the AI's thinking visible

- The analysis window shows the AI's bidding as a grid, like the product owner's mock-up; hovering any bid shows its reasoning.

![Hovering a bid shows the agent's reasoning](bridge_reasoning.webp "Hovering a bid shows why the agent chose it, under SEF 2024, with the hand it was holding.")

- A replay plays the bidding again with four card characters and their thought bubbles, so you can see each agent think in turn.
- A chat assistant, built on the same agent base, answers questions about the deal and replies with cards instead of a wall of text.

![The chat assistant answers with cards](bridge_chat.webp "The chat assistant reads the deal and the double-dummy table through tools, and answers with cards: the four hands and the DDA table.")
