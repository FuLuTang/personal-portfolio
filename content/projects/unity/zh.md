---
title: Unity 3D 场景制作
card_title: Unity 3D 场景制作
kind: 个人项目 · 2025
tags: Unity, C#, UdonSharp, VRChat
facts:
  分类: 个人
  技术栈: Unity 2022.3, UdonSharp（C#）, ProBuilder, Bakery
  平台: VRChat，PC 和 Android（Quest）
  状态: Studafé 2025 年 3 月起公开，已更新 127 个版本
links:
  - [在 VRChat 中打开](https://vrchat.com/home/world/wrld_2cc06f34-50f9-43e0-9662-96e1aa8cf278)
  - [GitHub](https://github.com/FuLuTang/Studafe)
stats:
  - 4700+ | Studafé 访问人次 | users
  - 95 | 收藏 | star
  - 127 | 发布版本 | check
gallery:
  - ![Unity 编辑器里的 Studafé](studafe_editor.webp)
  - ![世界页面：访问、收藏、版本](studafe_info.webp)
cover:
  - studafe_editor.webp
  - studafe_info.webp
summary: 课外的 Unity 作品：VRChat 世界和 avatar。主要作品 Studafé 是一个公开的学习咖啡厅，带同步播放器；2025 年 3 月上线以来 4700+ 访问、更新 127 个版本。
---

我在课外的 Unity 经验：给 VRChat 做的世界和 avatar，用 Unity 制作，交互部分用 UdonSharp（C#）。

## Studafé：VRChat 上的学习咖啡厅

一个公开的世界：一间安静的咖啡厅，大家来这里一起学习、一起看视频，或者就待着。主题取自游戏《女神异闻录 5》里的卢布朗咖啡馆。

![Unity 编辑器里的 Studafé](studafe_editor.webp "Unity 编辑器里的世界：左边层级里是咖啡厅、灯光、播放器和各种交互物件。")

### 我做了什么

- **空间**：两层的咖啡厅、门外街景、灯光和雨天效果；补充的结构用 ProBuilder 建模，光照用 Bakery 烘焙，让它在 Android（Quest）一体机上也跑得动。
- **一起学习**：房间里所有人同步观看的多个播放器、背景音乐、时钟、能在空中写字的笔，以及只听得到身边人的隔音区。
- **小游戏和细节**：转瓶子、投瓶子小游戏、进房记录和欢迎提示，用 UdonSharp（C#）编写或用 VRChat 社区工具配置。

### 它让我学到什么

做一个大家愿意反复回来的 3D 空间：控制性能让一体机也能流畅运行，按 VR 里的使用习惯摆放交互，再一版一版地改进（目前 127 个版本）。

![世界页面：访问、收藏、版本](studafe_info.webp "世界页面：4702 次访问、95 次收藏，2025 年 3 月公开，当前第 127 版。")

<!-- TODO：之后补 avatar 小节（每个 avatar 1 张展示图，可加 Unity 里骨骼/材质设置截图）。 -->
