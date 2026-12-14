---
title: Subtitle Tool
kind: Personal project · 2025
tags: Python, Tkinter, ttkbootstrap
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 11
  fullstack: 11
facts:
  Category: Personal
  Stack: Python, Tkinter (ttkbootstrap)
gallery:
  - ![Subtitle Tool Screenshot 1](SubtitleTool_p1.jpg)
  - ![Subtitle Tool Screenshot 2](SubtitleTool_p2.jpg)
summary: Turns Whisper transcripts into clean LRC/SRT subtitles and converts between the two formats.
cover:
  - SubtitleTool_p1.jpg
  - SubtitleTool_p2.jpg
---

A desktop tool written in Python 3.7+ with a Tkinter (ttkbootstrap) interface; it runs on macOS, Linux and Windows. It turns a Whisper transcript (JSON) or plain text into LRC/SRT subtitles step by step: convert to an intermediate format, remove repeated lines, shift the timing, then export. Each step is a separate script that runs in a background thread, so the window stays responsive. The interface is available in English, Chinese and French.

![Subtitle Toolkit main window](SubtitleTool_p1.jpg "Main window: split into preprocessing, content refinement and output processing, each step with its own Run button and status")

## Features

- Input: JSON (Whisper output) and TXT. Output: LRC and SRT; LRC files can also be converted to SRT.
- Removes repeated subtitle lines and shifts the timing by a given number of milliseconds, including timestamps past the one-hour mark.
- "midform", a compact intermediate format made for translation: you paste it into an LLM together with the prompt file in the repository, and the timestamps come back unchanged. Translation inside the app is still planned (the B1 card in the screenshot).

![Batch conversion tools](SubtitleTool_p2.jpg "Batch conversion window: add SRT or LRC files to a queue and convert them to the other format in one go")
