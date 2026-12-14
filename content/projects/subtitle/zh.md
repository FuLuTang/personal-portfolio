---
title: 字幕处理工具
kind: 个人项目 · 2025
tags: Python, Tkinter, ttkbootstrap
facts:
  分类: 个人
  技术栈: Python, Tkinter（ttkbootstrap）
gallery:
  - ![字幕工具主界面](SubtitleTool_p1.jpg)
  - ![批量转换工具](SubtitleTool_p2.jpg)
summary: 把 Whisper 转写结果整理成 LRC/SRT 字幕，并在两种格式之间转换。
---

一个桌面工具，用 Python 3.7+ 和 Tkinter（ttkbootstrap）写成，macOS、Linux 和 Windows 都能用。它把 Whisper 转写出的 JSON（或纯文本）一步步整理成 LRC/SRT 字幕：先转成中间格式，再去掉重复行、整体平移时间轴，最后导出。每一步是一个独立脚本，在后台线程里运行，界面不会卡住。界面有中文、英文和法语三种语言。

![字幕工具主界面](SubtitleTool_p1.jpg "主界面：分成预处理、内容处理和输出处理三个区域，每一步都有自己的 Run 按钮和状态提示")

## 功能

- 输入 JSON（Whisper 输出）和 TXT，输出 LRC 和 SRT；也能把 LRC 转成 SRT。
- 去掉重复的字幕行；按毫秒平移时间轴，超过一小时的时间戳也能正确处理。
- 自定义的中间格式 midform，专为翻译设计：把它和仓库里附带的提示词一起交给大模型，翻译回来时间轴不变。应用内直接翻译还在计划中（截图里的 B1 卡片）。

![批量转换工具](SubtitleTool_p2.jpg "批量转换窗口：把 SRT 或 LRC 文件加进队列，一次转换成另一种格式")
