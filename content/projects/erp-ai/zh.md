---
title: ERP AI · 门店分析与智能助手
kind: 企业实习 · 2026
tags: Python, FastAPI, AI Agent, ERP, Linux
facts:
  实习期间: 2026 年 5 月 6 日至 7 月 25 日
  岗位: 全栈 AI 开发实习生
  项目背景: 药店及零售 ERP · 中国福州
  后端与数据: Python · FastAPI · Uvicorn · Pandas · DuckDB
  人工智能: OpenAI SDK · AgentLoop
  前端: Vue（实习期间用 HTML/CSS/JavaScript，之后重构为 Vue）
  部署: Linux · systemd · Nginx
  状态: 实习期间已部署模块；价格推荐仍属原型
links:
  - [GitHub 公开源码](https://github.com/FuLuTang/AI-Store-Analysis-System)
card_title: ERP AI 实习项目
summary: 福州商搏软件，2026 年 5–7 月。为在运营的医药零售 ERP 开发 AI 插件。
points:
  - 从零自研 Agent 框架，未使用现成框架
  - 多轮迭代权限控制、沙箱隔离和操作溯源
  - 在 Linux 上用 Nginx + systemd 部署
gallery:
  - ![价格推荐界面](price-estimation.jpg)
  - ![经营诊断：数据导入](diagnosis-import.jpg)
  - ![价格计算结果与图表](price-result.jpg)
  - ![历史记录管理](history.jpg)
---

在福州商搏软件有限公司担任全栈 AI 开发实习生期间，我为现有药店及零售 ERP 开发 AI 功能。我直接与企业负责人沟通需求，围绕门店经营诊断、价格推荐和 AI Agent 客服三个模块完成开发。

## 三个业务模块

- 门店经营诊断——导入 ERP 导出文件（含压缩包）或通过 API 获取数据；探索异构文件、整理表格并计算指标，输出完整 Markdown 报告与 JSON 诊断卡片，将问题、数据依据和改进建议关联起来。
- 价格推荐——预检文件是否可用，对齐商品与销售数据，整理价格—销量观测点。由 Python 计算销售额，并在有进货成本时计算利润；界面展示图表与结构化建议。当前公开实现基于归一化观测点排序候选价格，推荐结果不代表普遍适用的最优售价。
- AI Agent 客服——结合会话历史、用户上传文件与受控的服务文档访问，通过工具和 ERP API 辅助处理业务任务，例如准备旧 ERP 数据导入。以账号文件空间及范围受限的服务授权约束数据访问与操作。

```mermaid
---
title: 经营诊断流程
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · 用户上传压缩包或 ERP 文件"] --> s2["2 · API 检查文件，创建一次隔离的运行"] --> s3["3 · Agent 探索文件结构，整理数据表"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · DuckDB 和 Python 计算需要的指标"] --> s5["5 · Agent 生成完整报告和简版视图"] --> s6["6 · 结果展示、记入历史，也可以推送回 ERP"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![经营诊断：数据导入](diagnosis-import.jpg "经营诊断页：导入面板里已经准备好三个数据文件，下面是启动 AI 诊断和强制停止的按钮")

```mermaid
---
title: 价格推荐流程
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · 用户提供销量、价格、促销、库存和进货成本"] --> s2["2 · 预检：系统判断数据是否可用"] --> s3["3 · Agent 清洗文件，把数据行对齐到目标商品"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · 观测数据转成归一化的价格—销量点"] --> s5["5 · Python 计算销售额、利润并给出推荐"] --> s6["6 · 前端展示曲线和推荐价格"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![价格推荐界面](price-estimation.jpg "价格推荐页：左侧导入数据并选候选价格数量，右侧显示进度和结果")

![价格计算结果与图表](price-result.jpg "结果面板：利润最高的两个候选价格，以及不同售价下的销量、销售额和利润曲线；鼠标悬停可以看到某个售价的具体数据")

```mermaid
---
title: AI 客服流程
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · 用户提问或上传文件"] --> s2["2 · 聊天机器人保留会话上下文"] --> s3["3 · Agent 按权限读取 chatbot/ 和 service_docs/"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · 执行敏感操作前可以先请求授权"] --> s5["5 · 需要时启动经营诊断或价格推荐"] --> s6["6 · 回答引用文档，或准备一个 ERP 操作"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## 系统架构

- Web 界面与 API——浏览器通过 FastAPI 上传文件、启动任务并获取结果。长任务提供状态与 SSE 进度日志，配套历史记录及取消操作。
- Agent 编排——自定义 AgentLoop 通过 OpenAI SDK 连接可配置的兼容模型接口，在单次运行的 workspace 内组织工具调用与工作计划，并区分输入、处理中间产物与输出。
- 数据处理与交付——使用 Python、Pandas 和 DuckDB 处理文件与分析数据，以结构化 JSON 对接前后端；通过 Linux、Uvicorn、systemd 和 Nginx 部署，并参与基于 GitHub 的自动更新流程。

![历史记录管理](history.jpg "历史记录管理：每次运行的时间、场景、数据文件和状态，可以打开、分享、下载或删除")

```mermaid
flowchart TB
    web["Web 应用"] <--> core["Agent 核心 + 账户管理"]
    core <--> erp[("现有 ERP 系统")]
```

```mermaid
---
title: Agent 内部组件
config:
  flowchart:
    rankSpacing: 28
    nodeSpacing: 30
---
flowchart TB
  subgraph IN["输入"]
    direction LR
    U["用户<br>文件 / 问题"] -- "上传 / API" --> API["FastAPI<br>运行 + 鉴权 + 日志"]
  end
  subgraph ORC["编排"]
    direction LR
    PLAN["工作计划<br>plan.json"] ---|"步骤"| LOOP["AgentLoop<br>消息 + 工具调用"] ---|"控制"| GUARD["防护<br>校验 + 中止"]
  end
  subgraph TOOLS["受控工具"]
    direction LR
    FR["探索<br>读取文件<br>结构 / 搜索"] ~~~ PY["处理<br>Python 沙箱<br>清洗 / 脚本"] ~~~ DB["计算<br>DuckDB<br>分析查询"] ~~~ SYS["触发<br>系统功能<br>诊断 / 定价 / 客服"]
  end
  subgraph OUT["数据与输出"]
    direction LR
    WS["隔离的 workspace<br>input / tables / output"] ---|"产物"| RES["结果<br>Markdown + JSON"] ---|"展示"| WEB["Web 界面<br>卡片 + 历史"]
  end
  IN -- "创建运行" --> ORC
  ORC --> TOOLS
  TOOLS --> OUT
```

```mermaid
---
title: AI Agent 与 ERP 内部接口的交互
---
flowchart LR
  U["用户"] -- "消息 + 账号凭据" --> C["AI 客服"]
  C -- "索要凭据" --> U
  C -- "① ERP API 文档" --> S[("Skills<br>业务文档")]
  C <-- "② API 请求" --> E["ERP 服务器<br>内部 API"]
```

## 我负责的工作

- 需求与设计——与企业负责人讨论用户期望的结果，将功能拆解为导入、处理、产出、界面和部署阶段，通过演示与反馈持续迭代。
- 全栈开发——独立承担三个模块的后端 API、Agent 工具与工作流、数据准备和 Web 界面开发，补充运行历史、进度日志和结构化结果展示等实用功能。
- 集成与运维——对接 ERP API，处理基于账号的文件隔离和授权，将模块部署至企业 Linux 服务器，并完成安装与自动更新相关工作。

```mermaid
---
title: 用户空间隔离与文档访问控制
---
flowchart LR
  A["用户 A<br>开发部员工"] --> C["AI 客服"]
  B["用户 B<br>财务负责人"] --> C
  C --> ST[("每个用户<br>独立的存储空间")]
  C --> R
  subgraph G["AI 权限守卫"]
    R{"权限缓存<br>（正则表达式）"} -- "未命中" --> L["审核用的 LLM<br>判断身份和请求的路径"]
  end
  R -- 命中 --> DOC[("文档库<br>文件路径")]
  L <--> DOC
```

```mermaid
---
title: 部署与更新
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · 本地开发，推送到 GitHub"] --> s2["2 · release 分支作为生产版本"] --> s3["3 · GitHub webhook 校验签名，触发 update_app.sh"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · Linux 服务器拉取代码、安装依赖"] --> s5["5 · 重启主 systemd 服务"] --> s6["6 · Web 应用和 API 供公司使用"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## 技术范围与版本演进

实习报告记录了 HTML/CSS/JavaScript 界面与 Python/FastAPI 后端；当前公开仓库包含 Vue 前端。本页区分实习职责与仓库后续演进，链接代码为持续发展的项目，并非冻结的实习交付快照。

## 工程思考与局限

我学会将数值计算与访问检查交给程序实现，让语言模型负责理解文件和解释结果。面对格式不一的导出文件，需要先探索结构，再处理数据，并约定明确的输出格式。价格推荐仍是辅助决策原型，观测点不足、促销和数据质量都会限制可信度。实习期内还没有做线上业务指标的效果评估。

## 公开展示范围

本页仅介绍通用技术工作并链接公开源码，不公开企业文档、客户数据、凭据、内部 API 细节或生产访问入口。本页的截图和图表内容取自我的实习报告。
