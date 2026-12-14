---
title: 霓虹 UNO
kind: 校内项目 · 团队 · 2026
tags: Vue 3, Node.js, Socket.io, 实时多人
facts:
  分类: 校内（团队项目）
  技术栈: Vue 3, Vite, Node.js, Express, Socket.io
  玩法: 手机当手柄，大屏当赛场，两队同时出牌
links:
  - [GitHub](https://github.com/yassine9-1/neon_uno)
gallery:
  - ![大屏上的一局](neon_uno_play.gif)
  - ![大厅：二维码和两队名单](neon_uno_lobby.webp)
  - ![蓝队获胜](neon_uno_victory.webp)
cover:
  - neon_uno_burst.webp
  - neon_uno_score.webp
  - neon_uno_lobby.webp
summary: 一个房间就能玩的派对游戏：手机当手柄，大屏当赛场，两队所有人同时出牌。难点是让每台手机和大屏实时同步。
points:
  - 多台设备同时操作：每张牌、每次摇手机都立刻反映到大屏上
  - 我负责的：大厅和分队、大屏上的出牌动效，以及补位用的电脑玩家
---

受 UNO 启发的线下派对游戏。投影或大屏是公共赛场，玩家扫二维码，手机就变成手柄。没有轮次：两队所有人同时出牌，谁先出有效牌谁得分。

![大厅：二维码和两队名单](neon_uno_lobby.webp "大屏上的大厅：玩家用手机扫二维码加入，自动分成两队。")

## 为什么一屋子人玩着热闹

- 不用等轮到自己：全场同时出牌，大屏一直在动。
- 手机不只是按钮：摇一摇摸牌；随机出现「病毒」时要赶紧摇手机，不然罚两张。
- 团队互动：出 Skip / Reverse 会把对方整队冻结几秒。

![大屏上的一局](neon_uno_play.gif "大屏上的一局：两队电脑玩家同时出牌，+4 炸开彩虹粒子，分数飘起，顶上的进度条来回拉锯。")

## 难点

很多台手机在同一时刻出牌，大屏要马上、公平地显示结果。手机和大屏都通过 Socket.io 连到 Node.js 服务器，由服务器判定哪张牌算数，再把新状态推给所有人。

## 我做的部分

- 大厅：扫码加入、平衡分队。
- 大屏这一侧的游戏表现：出牌动效、得分动画和卡面，让离得远的人也看得清局面。
- 人数不够时补位的电脑玩家（按规则出牌，不是 AI）。

![蓝队获胜](neon_uno_victory.webp "一局结束：蓝队先到 100 分。")
