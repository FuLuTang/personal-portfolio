---
title: 多人 3D 滚球游戏（开发中）
card_title: 多人 3D 滚球游戏
kind: 个人项目 · 开发中
tags: Unity, C#, 多人, AI Agent
facts:
  分类: 个人
  技术栈: Unity 2022.3, C#
  平台: VRChat
  状态: 开发中，尚未发布
gallery:
  - ![游戏中：推着球吸附物体](katamari_play.webp)
  - ![Unity 编辑器：开发中的工程](katamari_editor.webp)
cover:
  - katamari_play.webp
  - katamari_editor.webp
summary: 用 Unity 一个人开发的多人 3D 游戏：滚动小球吸起物体、越滚越大。开发中大量用 AI Agent 通过 MCP 驱动 Unity 编辑器。
points:
  - 球体物理、吸附成长、多人对战模式（测试中）
  - 约 500 次提交、800+ 个测试、12 项性能优化
---

个人项目：用 Unity 开发的多人 3D 游戏，玩法受《块魂》启发。滚动小球，吸起路上的物体，越滚越大。我更在意玩起来的手感和交互，而不是照搬原作。

![游戏中：推着球吸附物体](katamari_play.webp "游戏中：球已经吸起了剪刀和水枪")

## 已经做了什么

- 球的移动和接触、吸附物体、成长。
- 大厅和切换关卡。
- 双人对战模式：共享计分、吞掉对方、重生。目前只在模拟器里测过，还没有用多个真实客户端测。
- 12 项性能优化（按位置加载区域、LOD、GPU instancing 等）。在编辑器里，最重的一关从每帧 25–31 ms 降到 12–16 ms。

## 怎么做的

需求、设计决策和验收由我来做，大部分代码由 AI Agent 写：它们通过 MCP for Unity 驱动 Unity 编辑器，远程编译检查大约 8 秒一次。项目约 500 次提交，800 多个自动化测试（Unity 编辑器测试和 Python 工具测试）。

![Unity 编辑器：开发中的工程](katamari_editor.webp "开发中的 Unity 编辑器。右侧是 MCP for Unity 面板，AI Agent 就是通过它驱动编辑器的。")

## 状态

还没有发布。真人多人联网测试还没做。
