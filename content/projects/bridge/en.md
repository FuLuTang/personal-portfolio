---
title: Bridge Bidding Assistant
kind: School · Team of 9
tags: LLM Agents, Multi-agent orchestration, Evaluation, Vue 3
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 2
  ai: 2
  fullstack: 3
facts:
  Category: School (team of 9, Scrum)
  Role: Owner of the AI bidding agents · main front-end developer
  Stack: Python, FastAPI, Vue 3, Vite, SSE
  Source code: Hosted on the university's GitLab (not public)
plate: Screenshots not published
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

## AI bidding agents (my part)

- **Architecture**: my own agent loop and tool registry, working with both OpenAI and Anthropic APIs. Four seat agents are driven by an orchestrator.
- **Information isolation**: only the orchestrator sees all four hands; each seat agent gets its own hand, the public bidding and the vulnerability. A test checks it: if the other three hands change, the request sent to the model for that seat must stay byte-for-byte identical.
- **Fallback**: an illegal bid goes back to the model with the reason, at most twice; after that, the rules engine plays that turn.
- **Front end**: live view (SSE) of each agent's reasoning and tool calls.
- The same agent base is also used for the chat assistant and for importing a deal from a photo.

## Measurement and optimisation

- **Evaluation script**: seeded random deals, local double-dummy analysis of the optimal result, and bidding quality measured as the IMP gap to that result. It also records model steps, tokens, cache hits, tool calls and time. Results can be recomputed without calling the model again.
- **Every optimisation is compared before/after on the same deals and documented**, including attempts that didn't help and were rolled back.
- **Round 1**: putting a precomputed analysis into the prompt. On the same 5 deals, model steps per bid 2.05 → 1.13, input tokens 14,902 → 6,715 (−55%). The trade-off: the cache hit rate dropped, so uncached tokens actually rose by about 10%.
- **Round 2**: a "test this bid" tool made everything slower (59% of the time), so round 3 removed it.
- **Final comparison** (15 deals, each played twice): the average gap to the optimum is level with the rules engine (5.53 vs 5.47 IMP), but there are fewer big mistakes (10+ IMP): 7 out of 30, against 10 for the rules engine.

## Front end

- Built the front-end base from scratch with Vue 3 + Vite; main front-end developer.
- Card-by-card deal input that completes the last hand automatically; deal JSON format agreed with the backend; front/back integration.
