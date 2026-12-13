---
title: 霓虹 UNO
kind: 校内项目 · 团队
tags: Vue 3, Node.js, Socket.io, AI Bots
facts:
  分类: 校内（团队项目）
  技术栈: Vue 3, Vite, Node.js, Express, Socket.io
  玩法: 手机当手柄，大屏当赛场，两队同时出牌
links:
  - [GitHub](https://github.com/yassine9-1/neon_uno)
gallery:
  - ![+4 牌打出时的彩虹粒子](neon_uno_burst.webp)
  - ![出牌得分的浮动分数](neon_uno_score.webp)
  - ![大厅：二维码和两队名单](neon_uno_lobby.webp)
  - ![蓝队获胜](neon_uno_victory.webp)
cover:
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: 线下多人同屏的 UNO：手机扫码当手柄，投影大屏当赛场，两队所有人同时出牌，可加入不同强度的 AI。
points:
  - 合并了 11 个 PR：迁移到 Vue 3 + Vite、大厅分队、AI 玩家
  - AI 三档：同色优先、启发式、两步前瞻
---

基于经典 UNO 的线下多人游戏。投影或大屏是公共赛场，玩家用自己的手机当手柄：扫码加入，分成蓝、粉两队，所有人同时出牌，先出有效牌的人得分，先到 100 分的队伍获胜。

![大厅：二维码和两队名单](neon_uno_lobby.webp "大屏上的大厅：玩家用手机扫二维码加入，自动分成两队。")

## 玩法亮点

- 摇手机摸牌；随机出现的「病毒」事件要在 5 秒内摇手机治好，否则罚两张。
- 出 Skip / Reverse 会把对方整队冻结几秒。
- 计分综合手牌数、手牌颜色多样性、连续同色惩罚、对局时长和人数。
- 大厅可以平衡分队，也可以加入最多 5 个 AI。

![+4 牌打出时的彩虹粒子](neon_uno_burst.webp) ![出牌得分的浮动分数](neon_uno_score.webp "大屏上的出牌效果：+4 打出时的彩虹粒子，出了有效牌后浮起的得分。")

## 我做的部分

- 在团队项目里合并了 11 个 PR（其中 5 个是我指派 Copilot 编程代理完成、我审核后合并的）。
- 主导前端迁移到 Vue 3 + Vite，做了大厅和分队、开始界面、出牌动效和卡面。
- 写了 AI 玩家：同色优先、按牌型优先级的启发式，以及两步前瞻、按「得分 / 秒」选牌的最强档。

![蓝队获胜](neon_uno_victory.webp "一局结束：蓝队先到 100 分。")
