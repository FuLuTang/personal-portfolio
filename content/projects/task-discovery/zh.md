---
title: 任务发现插件（DeepSeek Harness）
card_title: 任务发现插件
kind: 个人项目 · 开源（MIT）
tags: LLM Agent, Node.js, React, 插件
facts:
  分类: 个人，开源（MIT）
  技术栈: Node.js, React, JavaScript
  测试: 476 个自动化测试
  状态: 我自己每天在用
links:
  - [GitHub](https://github.com/FuLuTang/dsh-task-discovery)
gallery:
  - ![输入框上方的新建议](suggestions-new.gif)
  - ![没有要做的事时保持安静](suggestions-quiet.gif)
  - ![渠道面板](channels.png)
summary: 给 Agent 应用写的插件：盯着邮件、Moodle、GitHub 等渠道，在输入框上方推荐最值得做的 3 件事。
points:
  - 每个渠道用不调模型的脚本检查，有变化才唤醒 Agent
  - 沙箱、命令白名单、每日调用预算；476 个测试
---

DeepSeek Harness 是我每天在用的 Agent 应用，这是我给它写的插件。灵感来自 ChatGPT 的「个性化建议」：不等我开口，它自己看各个渠道，在输入框上方推荐最多 3 件事。

## 怎么工作

- **渠道**：邮件、Moodle、GitHub、B站、WhatsApp、Google Drive、笔记……每个渠道有一个小的检查脚本，不调用模型。
- **有变化才唤醒**：脚本发现新东西，才唤醒用便宜模型的渠道 Agent；再由主 Agent 排序。
- **安全和成本**：脚本在沙箱里跑，命令走白名单；每天的模型调用有上限（默认 300 次）。
- **反馈闭环**：点击、关闭、👎 都会回传，下一次推荐会更准。
- **存储**：JSON 文件原子写入（临时文件、fsync、rename）；文件损坏时转成只读，不丢数据。

## 数字

- 手写约 3.5 万行（宿主、前端、测试），476 个自动化测试全部通过。
- 界面支持 8 种语言。
