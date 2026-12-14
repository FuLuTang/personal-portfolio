---
title: 字幕处理工具
kind: 个人项目 · 2025
tags: Python, Tkinter, AI API
facts:
  分类: 个人
  技术栈: Python, Tkinter, AI API
gallery:
  - ![Subtitle Tool Screenshot 1](SubtitleTool_p1.jpg)
  - ![Subtitle Tool Screenshot 2](SubtitleTool_p2.jpg)
summary: LRC/SRT 字幕的格式转换与翻译工具。
---

我使用 Python 3.7+ 和 Tkinter GUI 构建了一个多平台应用程序。该工具采用模块化架构和多线程技术。它支持多种字幕格式（JSON, SRT, LRC）并集成了用于文本和音频处理的 AI API。

![字幕工具主界面](SubtitleTool_p1.jpg "主界面：分成预处理、内容处理和输出处理三个区域，每一步都有自己的 Run 按钮和状态提示")

## 功能

- 多线程保证界面流畅。
- 支持 JSON, SRT, LRC 格式。
- AI 集成（文本/音频）。

![批量转换工具](SubtitleTool_p2.jpg "批量转换窗口：把 SRT 或 LRC 文件加进队列，一次转换成另一种格式")
