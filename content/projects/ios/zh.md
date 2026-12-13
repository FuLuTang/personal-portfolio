---
title: 项限 / 4Quadrants 四象限任务管理 (iOS)
kind: 个人项目 · 已上架 App Store
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
facts:
  分类: 个人
  技术栈: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  状态: 已上架 App Store（早期公测版）
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![Task app showing the four urgency and importance categories](task_ios_4categories.webp)
  - ![Task app ranking view](task_ios_classement.webp)
  - ![SwiftUI source code of the task app](task_ios_code.webp)
summary: 基于艾森豪威尔矩阵的任务管理 App，已上架 App Store；SwiftUI + SwiftData，带小组件和灵动岛，开发版已能和 Microsoft To Do 双向同步。
---

一款按「重要 × 紧急」把任务分进四个象限的任务管理 App，全部由我用 SwiftUI 独立开发，已上架 App Store（iPhone / iPad，中英双语）。

## 功能

- 按重要度和截止日期自动分到四个象限；把任务拖到别的象限，会自动调整它的重要度和紧急阈值。
- 四象限总览、列表、24 小时每日时间线（长按拖出任务块，按 30 分钟吸附）。
- 主屏小组件（可以直接在小组件上完成任务），以及锁屏 / 灵动岛的实时活动。
- 数据用 SwiftData 存在本地，通过 App Group 共享给小组件。

## 开发版（仓库主线，还没发布到商店）

- **与 Microsoft To Do 双向同步**：用 MSAL 登录微软账号，通过 Graph 的 delta 接口增量拉取；本地改动先进离线队列，只发送改动的字段，用 ETag 处理冲突，不认识的字段原样保留。
- macOS 桌面版，带可以浮在桌面上的待办便笺。
