---
title: Subtitle Tool
kind: Personal project · 2025
tags: Python, Tkinter, AI API
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 11
  ai: 6
facts:
  Category: Personal
  Stack: Python, Tkinter, AI API
gallery:
  - ![Subtitle Tool Screenshot 1](SubtitleTool_p1.jpg)
  - ![Subtitle Tool Screenshot 2](SubtitleTool_p2.jpg)
summary: Converts and translates LRC/SRT subtitles for audio and video.
cover:
  - SubtitleTool_p1.jpg
  - SubtitleTool_p2.jpg
---

I built a multi-platform application in Python 3.7+ using Tkinter GUI. The tool features modular architecture and multithreading. It handles various subtitle formats (JSON, SRT, LRC) and integrates AI APIs for text and audio processing.

![Subtitle Toolkit main window](SubtitleTool_p1.jpg "Main window: split into preprocessing, content refinement and output processing, each step with its own Run button and status")

## Features

- Multithreading for smooth UI.
- Support for JSON, SRT, LRC.
- AI Integration (Text/Audio).

![Batch conversion tools](SubtitleTool_p2.jpg "Batch conversion window: add SRT or LRC files to a queue and convert them to the other format in one go")
