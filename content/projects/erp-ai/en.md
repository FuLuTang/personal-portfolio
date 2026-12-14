---
title: ERP AI · Retail Analysis & Assistance
kind: Internship · 2026
tags: Python, FastAPI, AI Agent, ERP, Linux
focus:                         # which "您关注哪个方面" views show this project; number = rank (1-3 = big card)
  all: 1
  ai: 1
  fullstack: 1
facts:
  Period: 6 May – 25 July 2026
  Role: Full-stack AI developer intern
  Context: Pharmacy & retail ERP · Fuzhou, China
  Backend & data: Python · FastAPI · Uvicorn · Pandas · DuckDB
  AI: OpenAI SDK · AgentLoop
  Frontend: Vue (plain HTML/CSS/JavaScript during the internship, rebuilt in Vue afterwards)
  Deployment: Linux · systemd · Nginx
  Status: Modules deployed during the internship; pricing remains a prototype
links:
  - [Public source code on GitHub](https://github.com/FuLuTang/AI-Store-Analysis-System)
card_title: ERP AI Internship
summary: Fuzhou Shangbo Software (China), May–Jul 2026. AI plugin for a live pharmacy/retail ERP.
points:
  - Agent framework built from scratch, no existing library
  - Iterated on permissions, sandboxing and action traceability
  - Deployed on Linux with Nginx + systemd
cover:
  - price-estimation.jpg
  - diagnosis-import.jpg
  - price-result.jpg
  - history.jpg
gallery:
  - ![Price recommendation interface](price-estimation.jpg)
  - ![Business diagnosis: data import](diagnosis-import.jpg)
  - ![Price calculation result and chart](price-result.jpg)
  - ![History record management](history.jpg)
---

During my full-stack AI internship at Fuzhou Shangbo Software Co., Ltd., I developed AI features for an existing pharmacy and retail ERP. Working directly with the company director, I translated business needs into three modules: store diagnostics, price recommendations and an AI customer-support agent.

## Three business modules

- Store diagnostics — Import ERP exports, including archives, or retrieve data through APIs. Explore heterogeneous files, structure tabular data and calculate indicators. Produce a detailed Markdown report and concise JSON diagnostic cards linking findings to evidence and suggested actions.
- Price recommendations — Check input suitability, align product and sales data, and prepare price–volume observations. Python calculates revenue and, when purchase cost is available, profit; the interface presents charts and structured recommendations. In the current public implementation, candidates are ranked from normalized observations, rather than establishing a universally optimal price.
- AI customer support — Combine conversation history, user-provided files and controlled access to service documentation. Use tools and ERP APIs to assist with tasks such as preparing data imports from a previous ERP. Account-level file spaces and scoped service authorization frame access and actions.

```mermaid
---
title: Store diagnostics workflow
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · The user uploads an archive or ERP files"] --> s2["2 · The API checks the files and creates an isolated run"] --> s3["3 · The agent explores the structures and prepares the tables"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · DuckDB and Python compute the useful indicators"] --> s5["5 · The agent writes a full report and a short summary view"] --> s6["6 · The result is shown, saved in the history and can be pushed to the ERP"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![Business diagnosis: data import](diagnosis-import.jpg "Business diagnosis page: the import panel with three data files ready, and the buttons to start the AI diagnosis or force-stop it")

```mermaid
---
title: Price recommendation workflow
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · The user provides sales, prices, promotions, stock and purchase cost"] --> s2["2 · Precheck: the system checks whether the data look usable"] --> s3["3 · The agent cleans the files and aligns the rows on the target product"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · The observations become normalized price–volume points"] --> s5["5 · Python computes revenue, profit and the recommendation"] --> s6["6 · The front end shows the curves and the recommended prices"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![Price recommendation interface](price-estimation.jpg "Price recommendation page: import data and choose the number of candidates on the left, progress and results on the right")

![Price calculation result and chart](price-result.jpg "Result panel: the two candidate prices with the highest profit, and curves of volume, revenue and profit by selling price; hovering shows the figures for one price")

```mermaid
---
title: AI customer-support workflow
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · The user asks a question or adds files"] --> s2["2 · The chatbot keeps the conversation context"] --> s3["3 · The agent reads chatbot/ and service_docs/ according to the user's rights"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · It can ask for authorization before a sensitive action"] --> s5["5 · If needed, it runs a diagnosis or a price recommendation"] --> s6["6 · The answer cites the documents or prepares an ERP action"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## System architecture

- Web interface & API — The browser uploads files, starts jobs and retrieves results through FastAPI. Long-running jobs expose status and SSE progress logs, with history and cancellation controls.
- Agent orchestration — A custom AgentLoop uses the OpenAI SDK and configurable compatible model endpoints. It coordinates tool calls and a work plan inside a run workspace, separating input files, intermediate artifacts and outputs.
- Data & delivery — Python, Pandas and DuckDB support file processing and analytical work. Structured JSON connects backend outputs to the UI; Linux, Uvicorn, systemd and Nginx support deployment. GitHub-based update automation forms part of the operational workflow.

![History record management](history.jpg "History management: each run's time, scenario, data files and status, with buttons to open, share, download or delete")

```mermaid
flowchart TB
    web["Web app"] <--> core["Agent core + account management"]
    core <--> erp[("Existing ERP system")]
```

```mermaid
---
title: Inside the agent
config:
  flowchart:
    rankSpacing: 28
    nodeSpacing: 30
---
flowchart TB
  subgraph IN["Input"]
    direction LR
    U["User<br>files / question"] -- "upload / API" --> API["FastAPI<br>run + auth + logs"]
  end
  subgraph ORC["Orchestration"]
    direction LR
    PLAN["Work plan<br>plan.json"] ---|"steps"| LOOP["AgentLoop<br>messages + tool calls"] ---|"checks"| GUARD["Guardrails<br>validation + stop"]
  end
  subgraph TOOLS["Controlled tools"]
    direction LR
    FR["explores<br>File reading<br>structure / search"] ~~~ PY["processes<br>Python sandbox<br>cleaning / scripts"] ~~~ DB["computes<br>DuckDB<br>analytical queries"] ~~~ SYS["triggers<br>System functions<br>diagnosis / price / chatbot"]
  end
  subgraph OUT["Data and outputs"]
    direction LR
    WS["Isolated workspace<br>input / tables / output"] ---|"artifacts"| RES["Results<br>Markdown + JSON"] ---|"display"| WEB["Web interface<br>cards + history"]
  end
  IN -- "creates a run" --> ORC
  ORC --> TOOLS
  TOOLS --> OUT
```

```mermaid
---
title: How the AI agent talks to the ERP's internal APIs
---
flowchart LR
  U["User"] -- "message + credentials" --> C["AI chatbot"]
  C -- "asks for credentials" --> U
  C -- "① ERP API documentation" --> S[("Skills<br>business documentation")]
  C <-- "② API request" --> E["ERP server<br>internal APIs"]
```

## My contribution

- Requirements & design — Discussed expected user results with the director, broke the work into import, processing, output, interface and deployment stages, and iterated on demonstrations and feedback.
- Full-stack development — Worked independently across backend APIs, agent tools and workflows, data preparation, and web interfaces for the three modules. Added practical features including execution history, progress logs and structured result views.
- Integration & operations — Connected workflows to ERP APIs, worked on account-based file separation and authorization, deployed to the company’s Linux server and contributed to installation and update automation.

```mermaid
---
title: Separate user spaces and document access control
---
flowchart LR
  A["User A<br>development team"] --> C["AI chatbot"]
  B["User B<br>finance manager"] --> C
  C --> ST[("A storage space<br>for each user")]
  C --> R
  subgraph G["AI permission guard"]
    R{"Cached rights<br>(regular expressions)"} -- "not found" --> L["Checking LLM<br>looks at the identity<br>and the requested path"]
  end
  R -- found --> DOC[("Document base<br>file paths")]
  L <--> DOC
```

```mermaid
---
title: Deployment and updates
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · Local development, then push to GitHub"] --> s2["2 · The release branch is the production version"] --> s3["3 · A GitHub webhook checks the signature and runs update_app.sh"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · The Linux server pulls the code and installs the dependencies"] --> s5["5 · The main systemd service restarts"] --> s6["6 · The web app and the API are available to the company"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## Technical scope & evolution

The internship report describes HTML/CSS/JavaScript interfaces and a Python/FastAPI backend. The public repository now includes a Vue frontend. This page distinguishes the internship responsibilities from the repository’s subsequent evolution; the linked code is a living project, not a frozen internship snapshot.

## Engineering lessons & limits

I learned to keep numerical calculations and access checks in program code, while using the language model to interpret files and explain results. Heterogeneous exports required exploration before processing and explicit output contracts. Price recommendations remain a decision-support prototype: sparse observations, promotions and data quality limit confidence. No evaluation against live business metrics was done during the internship.

## Public presentation

This overview presents general engineering work and links to the public source repository. Company documents, customer datasets, credentials, internal API details and production access are excluded. The screenshots and the content of the diagrams on this page come from my internship report.
