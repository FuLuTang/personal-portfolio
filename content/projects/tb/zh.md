---
title: 邮件智能摘要助手 (AI Chatting Mail Summarizer)
kind: 个人项目 · 已上架 Thunderbird 商店 · 2025
tags: Thunderbird, JavaScript, AI Integration, AI Agent
facts:
  分类: 个人
  技术栈: JavaScript, Thunderbird WebExtension API, OpenAI 兼容接口
  状态: 已以 “AI Chatting Mail Summarizer” 之名发布至 Thunderbird 扩展商店
links:
  - [GitHub](https://github.com/FuLuTang/tb-ai-summary)
  - [Thunderbird 扩展商店](https://addons.thunderbird.net/thunderbird/addon/ai-chatting-mail-summarizer/)
gallery:
  - ![Main Interface](tb-ai-summary_main.png)
  - ![Briefing Feature](tb-ai-summary_briefing.png)
  - ![Settings Page](tb-ai-summary_setting.png)
summary: 已上架 Thunderbird 官方扩展商店的邮件 AI 摘要插件：单封摘要、紧急度评分、批量处理和简报；开发版加入了自己写的 ReAct 邮件助手。
points:
  - 已上架商店：摘要、1–10 紧急度评分、限速批量处理、简报
  - 开发版：自研 ReAct 邮件助手，高 / 中 / 低三档模型分工
---

这是一个 Thunderbird 邮件客户端的 AI 扩展。它用 Thunderbird WebExtension API 读取邮件，后台脚本调用兼容 OpenAI 格式的聊天接口生成摘要，结果缓存在本地；接口地址和模型都可以自己填。

![Thunderbird 中的扩展面板](tb-ai-summary_main.png "在 Thunderbird 里使用：右侧面板显示当前邮件的摘要、关键词、紧急度评分和待办事项")

2025 年 12 月初开始开发，大约一周后提交到官方商店。开发中大量使用 AI 编程助手，并在仓库里维护了给 AI 看的开发文档。

## 商店版功能

- 对单封邮件生成摘要、关键词和 1–10 的紧急度评分（附理由）。
- 限速批量处理最近的邮件（令牌桶限速 + 并发池）。
- 根据高紧急度的摘要，一键生成简报。
- 界面支持中、英、法、日四种语言。

![简报页](tb-ai-summary_briefing.png "简报页：把紧急度高的邮件摘要合成一份简报，并列出来源邮件") ![设置页](tb-ai-summary_setting.png "设置页：接口地址、模型、限速、缓存数量和简报的紧急度门槛")

## 开发版：ReAct 邮件助手

- 自己写的 ReAct 循环，没有用现成框架：高档模型负责规划和每 3 步复盘，中档负责推理和最终回答，低档负责解析工具参数。
- 工具包括搜索邮件、查看标签和对话串。这部分在 GitHub 主线上，还没有包含在商店版本里。
