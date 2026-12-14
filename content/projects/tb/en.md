---
title: AI Chatting Mail Summarizer
kind: Personal project · On the Thunderbird store · 2025
tags: Thunderbird, JavaScript, AI Integration, AI Agent
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 6
  ai: 4
  fullstack: 7
facts:
  Category: Personal
  Stack: JavaScript, Thunderbird WebExtension API, OpenAI-compatible API
  Status: Published on Thunderbird Add-ons as “AI Chatting Mail Summarizer”
links:
  - [GitHub](https://github.com/FuLuTang/tb-ai-summary)
  - [Thunderbird Add-ons](https://addons.thunderbird.net/thunderbird/addon/ai-chatting-mail-summarizer/)
gallery:
  - ![Main Interface](tb-ai-summary_main.png)
  - ![Briefing Feature](tb-ai-summary_briefing.png)
  - ![Settings Page](tb-ai-summary_setting.png)
summary: AI email summary add-on published on the official Thunderbird store: per-email summaries, urgency scores, batch processing and briefings. The development version adds a ReAct mail assistant I wrote.
points:
  - Published version: summaries, 1–10 urgency scores, rate-limited batch processing, briefings
  - Development version: my own ReAct mail assistant with high / mid / low model tiers
cover:
  - tb-ai-summary_main.png
  - tb-ai-summary_briefing.png
  - tb-ai-summary_setting.png
---

An AI add-on for the Thunderbird mail client. It reads emails through the Thunderbird WebExtension API; a background script calls an OpenAI-compatible chat API to write summaries, which are cached locally. The API address and model are configurable.

![Add-on panel in Thunderbird](tb-ai-summary_main.png "In Thunderbird: the side panel shows the summary, keywords, urgency score and action items of the open email")

I started it in early December 2025 and submitted it to the official store about a week later. I used AI coding assistants heavily and kept AI-facing development docs in the repository.

## Published version

- Summary, keywords and a 1–10 urgency score (with reasons) for each email.
- Rate-limited batch processing of recent emails (token bucket + worker pool).
- One-click briefing built from the most urgent summaries.
- UI in Chinese, English, French and Japanese.

![Briefing page](tb-ai-summary_briefing.png "Briefing page: the most urgent summaries merged into one briefing, with its source emails listed") ![Settings page](tb-ai-summary_setting.png "Settings page: API address, model, rate limits, cache size and the urgency threshold for briefings")

## Development version: ReAct mail assistant

- My own ReAct loop, no existing framework: the high-tier model plans and reviews every 3 steps, the mid-tier model reasons and answers, the low-tier model parses tool arguments.
- Tools include email search, tags and threads. This is on the GitHub main branch and not yet in the store version.
