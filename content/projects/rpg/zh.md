---
title: 2D RPG 游戏
kind: 校内项目 · 2 人 · BUT1
tags: C++, SDL2, 游戏逻辑
facts:
  分类: 校内（2 人小组，BUT1 第一学期）
  技术栈: C++, SDL2, SDL_image
  时间: 2024 年 10 月 – 2025 年 1 月
gallery:
  - ![Gameplay](2DGame_gameing.webp)
  - ![Game Over Screen](2DGame_gameover.webp)
  - ![Code Snippet](2DGame_code.webp)
summary: 在老师提供的 SDL2 小框架上，两人合作用 C++ 写完一个 2D 像素冒险游戏的全部游戏逻辑。
---

BUT1 第一学期的课程项目，两人小组。老师提供了一个封装 SDL2 窗口、贴图和键盘事件的小框架，我们在它上面用 C++ 写游戏本身。

## 我们写的部分

- 从文本文件读取关卡和物品字典，地图由瓦片拼成，判断哪些格子能走。
- 角色移动、行走动画和碰撞检测。
- 敌人（骷髅、幽灵）自动移动，可以调整速度和行动模式，这是在题目要求之外加的。
- 拾取物品，收集完过关；碰到敌人就失败。

![游戏画面](2DGame_gameing.webp "游戏画面：瓦片拼成的房间里有金币、骷髅和幽灵") ![失败画面](2DGame_gameover.webp "碰到敌人后出现的 GAME OVER 画面")

这个项目让我第一次接触游戏主循环、精灵动画和碰撞判断，也练了用 C++ 组织多个类。

![BRAVO 画面与 C++ 代码](2DGame_code.webp "过关时的 BRAVO 画面，旁边是编辑器里的 C++ 源码和控制台输出")
