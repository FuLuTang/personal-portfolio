---
title: 项限 / 4Quadrants 四象限任务管理 (iOS)
kind: 个人项目 · 已上架 App Store · 2026
tags: SwiftUI, SwiftData, iOS, Microsoft Graph
facts:
  分类: 个人
  技术栈: SwiftUI, SwiftData, WidgetKit, Microsoft Graph
  状态: App Store 1.0 正式版（2026 年 12 月）
links:
  - [GitHub](https://github.com/FuLuTang/FourQuadrants)
  - [App Store](https://apps.apple.com/app/id6758995394)
gallery:
  - ![App Store 截图：四象限看板、每日时间线、iPad](ios_store_overview.webp)
summary: 基于艾森豪威尔矩阵的任务管理 App，1.0 版已上架 App Store；SwiftUI + SwiftData，带小组件、实时活动，能和 Microsoft To Do 双向同步。
---

一款按「重要 × 紧急」把任务分进四个象限的任务管理 App，全部由我用 SwiftUI 独立开发。1.0 版已上架 App Store，支持 iPhone 和 iPad，中英双语。2026 年 3 月起就有早期版本上架，但当时没有开放欧洲和中国区。

![App Store 截图：四象限看板、每日时间线、iPad](ios_store_overview.webp "App Store 页面上的截图：四象限看板、每日时间线，以及 iPad 上的布局。")

## 功能

- 按重要度和截止日期自动分到四个象限；把任务拖到别的象限，会自动调整它的重要度和紧急阈值。可以设置截止前多久把任务标为紧急。
- 四象限总览、列表、24 小时每日时间线（长按拖出任务块，按 30 分钟吸附）。
- 四象限总览、象限任务、今日日程三种小组件，放在主屏和锁屏；锁屏和灵动岛上的实时活动用时间轴显示日程进度。
- 不登录也能在本地使用；数据用 SwiftData 存储，通过 App Group 共享给小组件。

## 与 Microsoft To Do 同步

- 可选：在设置里连接微软账号。
- 用 MSAL 登录，通过 Graph 的 delta 接口增量拉取；本地改动先进离线队列，只发送改动的字段，用 ETag 处理冲突，不认识的字段原样保留。

## 开发中

- macOS 桌面版，带可以浮在桌面上的待办便笺。
