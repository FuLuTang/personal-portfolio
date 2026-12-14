---
title: 任务发现插件（DeepSeek Harness）
card_title: 任务发现插件
kind: 个人项目 · 开源 · 2026
tags: LLM Agent, Node.js, React, 插件
facts:
  分类: 个人，开源（MIT）
  技术栈: Node.js, React, JavaScript
  界面语言: 8 种
  状态: 我自己每天在用
links:
  - [GitHub](https://github.com/FuLuTang/dsh-task-discovery)
gallery:
  - ![输入框上方的新建议](suggestions-new-zh.gif)
  - ![已有对话里的推荐行](suggestions-row-zh.gif)
  - ![没有要做的事时保持安静](suggestions-quiet-zh.gif)
  - ![渠道面板](channels-zh.png)
cover:
  - suggestions-new-zh.gif
  - channels-zh.png
  - suggestions-quiet-zh.gif
summary: 给 Agent 应用写的插件：盯着邮件、Moodle、GitHub 等渠道，在输入框上方推荐最值得做的 3 件事。
points:
  - 每个渠道用不调模型的脚本检查，有变化才唤醒 Agent
  - 安全和成本可控：沙箱、命令白名单、每日调用预算
---

*Save Your Attention.*

给 DeepSeek Harness 写的插件，DeepSeek Harness 是我每天在用的 Agent 应用。

## 这是一个主动式插件

灵感来自 ChatGPT Plus/Pro 的「**个性化主页建议**」。

插件会找出 DSH 内部和本机上所有能拿到信息的渠道，只读地翻阅、持续盯着，帮我发现还没注意到的事。

## 界面展示

![新对话页输入框上方的推荐](suggestions-new-zh.gif "在首页，推荐和当前工作区有关的最重要的 3 件事。当前工作区条目不多时，用全局条目补上。")

![已有对话里的推荐行](suggestions-row-zh.gif "在已有的对话里，推荐放在输入框上方。")

![开始打字后推荐收起](suggestions-quiet-zh.gif "你开始干活了，它就先消失。")

## 任意渠道

渠道可以是本机能拿到信息的任何方式：邮箱插件、日历、网盘、GitHub CLI、Moodle、WhatsApp、其他 MCP……初始化时 Agent 会自己去找。

![渠道面板](channels-zh.png "插件页面里的渠道面板：每个渠道一张卡片，显示上次检查的结果，可以开关、编辑，或让它马上检查一次。")

## 它是怎么工作的

```mermaid
flowchart BT
  M--> |解析| U["💡<br>输入框上方<br>的推荐"]
  CH <--> M(("主对话"))
  subgraph CH["-- 渠道 --<br>DSH 和本机的连接器与工具"]
    direction TB
    A["📧 邮箱"]
    B["📅 日历"]
    C["☁️ 网盘"]
    D["🐙 GitHub CLI"]
    G["🔌 其他 MCP"]
    F["……更多"]
  end
```

**渠道**是插件替我盯着的一个信息来源。每个渠道有一个定时运行、不调用模型的检查脚本，发现变化才唤醒这个渠道的 Agent（用便宜的模型）去读，再把要点报给主对话。

**主对话**把各个渠道串起来，记下项目、计划和期限，挑出最值得做的几件事推到输入框上方，优先推荐几个来源对得上、有缺口或期限将到的事。新渠道也由它自己找：写检查脚本、试跑、启用。

## 安全和成本

- 脚本在沙箱里跑，命令只有命中白名单才执行。
- 每天的模型调用有上限（默认 300 次）；检查没发现变化就不花钱。
- 点击、关闭、👎 都会回传，下一次推荐会更准。
- 数据存成 JSON，原子写入；文件损坏时转为只读，不丢数据。

