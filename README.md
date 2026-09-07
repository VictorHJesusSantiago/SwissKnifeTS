<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-Current-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

</div>

---

<div align="center">

```
██████╗ ██████╗ ███████╗██████╗ ██╗  ██╗███████╗██████╗ ███████╗
██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║  ██║██╔════╝██╔══██╗██╔════╝
██║   ██║██████╔╝███████╗██████╔╝███████║█████╗  ██████╔╝█████╗
██║   ██║██╔═══╝ ╚════██║██╔═══╝ ██╔══██║██╔══╝  ██╔══██╗██╔══╝
╚██████╔╝██║     ███████║██║     ██║  ██║███████╗██║  ██║███████╗
 ╚═════╝ ╚═╝     ╚══════╝╚═╝     ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝
   TS — Unified engineering operations center (React / TypeScript / Vite / D3)
```

---

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Charts-D3.js-F9A03C?style=for-the-badge&logo=d3&logoColor=white)](https://d3js.org/)
[![Vitest](https://img.shields.io/badge/Testes-Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Status](https://img.shields.io/badge/Status-Production--Ready-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)]()

<br/>

> **A unified engineering operations center built with React, TypeScript, Vite and D3.js** —
> executive view, CI/CD, logs, tickets, network & microservice graphs, Kubernetes, runbooks.

<br/>

![Pages](https://img.shields.io/badge/Pages-16-646CFF?style=flat-square)
![Components](https://img.shields.io/badge/Components-28-61DAFB?style=flat-square)
![TS Files](https://img.shields.io/badge/TS%20Files-127-3178C6?style=flat-square)
![Persistence](https://img.shields.io/badge/Storage-localStorage-10B981?style=flat-square)

</div>

---

## 📑 Table of Contents

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ System**
- [Overview](#-overview)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Design Patterns](#-design-patterns-applied)
- [Project Structure](#-project-structure)

**📦 Modules**
- [Infrastructure & Cloud](#-infrastructure--cloud)
- [CI/CD & Delivery](#-cicd--delivery)
- [Observability & Ticketing](#-observability--ticketing)
- [Governance & Productivity](#-governance--productivity)

</td>
<td valign="top" width="50%">

**💼 Business**
- [Business Rules](#-business-rules)
- [Functional Requirements](#-functional-requirements)
- [Non-Functional Requirements](#-non-functional-requirements)

**📐 Design**
- [Data Model](#-data-model)
- [System Flows](#-system-flows)

**🔐 Security & Ops**
- [Security](#-security)
- [Installation & Execution](#-installation--execution)
- [Automated Tests](#-automated-tests)
- [Metrics & Monitoring](#-metrics--monitoring)
- [Known Limitations](#-known-limitations)

</td>
</tr>
</table>

---

</details>

## 🌟 Overview

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

**Opsphere** (package `opsphere`) is a **unified engineering operations center** built with React, TypeScript, Vite and D3.js. It consolidates **16 product pages** covering infrastructure, delivery, observability and governance into a single **single-page application**.

> 🧰 **Core tenet:** operational demo data in `src/data`, shared design system in `src/components`, lazy-loaded pages, and **`localStorage` persistence** for user-driven actions (tickets, assets, namespaces, runbooks). Network and microservice graphs use D3.js force simulation with zoom and draggable nodes.

### 🎯 System Objectives

| Objective | Description |
|-----------|-------------|
| 🧭 **Executive view** | Platform-wide overview at a glance |
| 🔄 **CI/CD** | Pipeline metrics & execution |
| 📜 **Logs** | Search, filter and export log explorer |
| 🎫 **Tickets** | Ticketing board with local persistence |
| 🌐 **Networking** | Interactive network topology graph |
| ☸️ **Kubernetes** | Cluster health & self-service namespaces |
| 🗺️ **Dependencies** | Microservice dependency map |
| 📋 **Runbooks** | Interactive checklists with history |

---

</details>

## 🏗️ System Architecture

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Frontend Architecture

```mermaid
flowchart TB
    subgraph APP["⚛️  React SPA (Vite)"]
        SHELL[AppShell / layout]
        PAGES["16 Pages (lazy)"]
        COMPONENTS["28 Shared components"]
        CTX["13 Contexts"]
        HOOKS["8 Hooks"]
        DATA["29 Data modules"]
    end
    APP --> D3["D3.js force simulations"]
    APP --> LS["localStorage persistence"]
    SHELL --> PAGES
    PAGES --> COMPONENTS
    COMPONENTS --> CTX
    CTX --> HOOKS
    HOOKS --> DATA
    style APP fill:#1e3a5f,color:#fff
    style D3 fill:#F9A03C,color:#000
    style LS fill:#10B981,color:#fff
```

### Module Organization

```mermaid
flowchart LR
    subgraph PAGES["Pages (16)"]
        P1[Overview] P2[Capacity] P3[Comparator] P4[Help]
    end
    subgraph PAGES2["Pages (16)"]
        P5[Kubernetes] P6[Logs] P7[Namespaces] P8[Network]
    end
    subgraph PAGES3["Pages (16)"]
        P9[Pipelines] P10[Runbooks] P11[Services] P12[Settings]
    end
    subgraph PAGES4["Pages (16)"]
        P13[Terraform] P14[Tickets] P15[Assets] P16[Vulnerabilities]
    end
```

---

</details>

## 🛠️ Technology Stack

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **🧠 UI** | React | 18.3 | Component UI |
| **🧠 Language** | TypeScript | 5.7 | Typed frontend |
| **⚙️ Build** | Vite | 6 | Dev server + build |
| **📊 Charts** | D3.js | 7.9 | Force graphs & charts |
| **🧩 Icons** | lucide-react | 0.468 | Icon set |
| **🧪 Unit tests** | Vitest 4 + Testing Library | — | Component tests |
| **🧪 E2E** | Playwright | 1.61 | End-to-end tests |
| **🗄️ Persistence** | localStorage | — | User-driven actions |
| **📐 Lint/Types** | ESLint 9 + tsc | — | Code quality |

---

</details>

## 🎨 Design Patterns Applied

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| Pattern | Where | Rationale |
|---------|-------|-----------|
| 🧩 **Componentization** | `src/components` | Reusable design system |
| ⚡ **Lazy loading** | Pages on demand | Faster initial load |
| 🧠 **Context + hooks** | `src/context`, `src/hooks` | Shared state management |
| 🛡️ **Error boundary** | `ErrorBoundary.tsx` | Graceful failure isolation |
| 💾 **localStorage adapter** | Tickets/assets/namespaces | Client-side persistence |
| 📊 **D3 force layout** | Network & services | Interactive topology |

---

</details>

## 📁 Project Structure

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

```
SwissKnifeTS/  (package "opsphere")
│
├── 📄 package.json / vite.config.ts / vitest.config.ts / playwright.config.ts
├── 📄 tsconfig*.json / eslint.config.js / index.html
├── 📂 src/
│   ├── 📂 pages/          # 16 product pages (Overview, Pipelines, Logs, Tickets…)
│   ├── 📂 components/     # 28 components (charts, graph, layout, kubernetes, ui…)
│   ├── 📂 context/        # 13 state contexts
│   ├── 📂 hooks/          # 8 custom hooks
│   ├── 📂 data/           # 29 operational demo data modules
│   ├── 📂 utils/          # 25 utility modules
│   ├── 📂 config/ / types/ / i18n/ / styles/ / test/
│   └── 📂 …/
├── 📂 e2e/                # Playwright specs (navigation.spec.ts)
├── 📂 docs/ / public/ / coverage/ / dist/
│
├── 📄 README.md           # 🇺🇸 English (primary)
├── 📄 README_PT.md        # 🇧🇷 Português
└── 📄 README_ES.md        # 🇪🇸 Español
```

---

</details>

## 📦 System Modules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### 🏗️ Infrastructure & Cloud

`KubernetesPage` (cluster health), `NamespacesPage` (self-service portal), `TerraformPage` (Terraform state explorer), `CapacityPage` (capacity & team allocation), `AssetsPage` (IT asset management).

### 🔄 CI/CD & Delivery

`PipelinesPage` (pipeline metrics & execution), `ServicesPage` (microservice dependency map), `ComparatorPage` (service comparison).

### 📜 Observability & Ticketing

`LogsPage` (log explorer with search/filter/export), `TicketsPage` (ticketing board with local persistence), `NetworkPage` (interactive network topology).

### 🛡️ Governance & Productivity

`VulnerabilitiesPage` (management & remediation), `RunbooksPage` (interactive checklists with history), `OverviewPage` (executive view), `SettingsPage`, `HelpPage`.

---

</details>

## 💼 Business Rules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| # | Rule | Enforcement |
|---|------|-------------|
| BR-01 | User-driven actions persist locally | `localStorage` adapter |
| BR-02 | Pages load on demand | Lazy-loading routing |
| BR-03 | Network & services render via D3 | Force simulation |
| BR-04 | Operational data is realistic demo data | `src/data` modules |
| BR-05 | UI failures are isolated | Error boundary |
| BR-06 | Consistent design via shared components | Design system |

---

</details>

## ✅ Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| **RF-01** | Executive platform view | 🔴 High | ✅ Implemented |
| **RF-02** | Pipeline metrics & execution | 🔴 High | ✅ Implemented |
| **RF-03** | Log explorer (search/filter/export) | 🔴 High | ✅ Implemented |
| **RF-04** | Ticketing board with persistence | 🔴 High | ✅ Implemented |
| **RF-05** | Network topology graph (D3) | 🟡 Medium | ✅ Implemented |
| **RF-06** | Kubernetes health & namespaces | 🟡 Medium | ✅ Implemented |
| **RF-07** | Terraform state explorer | 🟡 Medium | ✅ Implemented |
| **RF-08** | Vulnerability management & runbooks | 🟢 Low | ✅ Implemented |

---

</details>

## ⚡ Non-Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Performance | Lazy-loaded pages | Fast initial load |
| **RNF-02** | ✅ Correctness | Unit + e2e coverage | Vitest + Playwright |
| **RNF-03** | 🧩 Maintainability | Component design system | 28 shared components |
| **RNF-04** | 🔒 Robustness | Error boundary isolation | Graceful failures |
| **RNF-05** | 🔧 Tooling | Lint + typecheck + build clean | ESLint + `tsc -b` |

---

</details>

## 🗄️ Data Model

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!NOTE]
> Operational demo data lives in `src/data`; user-driven actions persist to `localStorage`. No backend/database is required.

| Entity | Attributes | Source |
|--------|-----------|--------|
| 🎫 Ticket | id, title, status, assignee, priority | localStorage |
| 📦 Asset | id, name, type, owner, state | localStorage |
| ☸️ Namespace | name, team, quota, status | localStorage |
| 📋 Runbook | id, steps, checklist, history | localStorage |
| 📡 Pipeline | name, status, duration, success rate | demo data |
| 📜 Log | level, message, timestamp, source | demo data |
| 🌐 Graph node | id, label, group, links | demo data (D3) |

---

</details>

## 🔄 System Flows

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Page Loading Flow (Lazy)

```mermaid
flowchart LR
    A([Route]) --> B[Lazy import page]
    B --> C{Suspense}
    C -- Loading --> D[Fallback]
    C -- Ready --> E[Render page]
    E --> F[Shared components + context]
    style C fill:#1565C0,color:#fff
```

### D3 Graph Interaction Flow

```mermaid
sequenceDiagram
    autonumber
    participant UI as Network/Services page
    participant D3 as D3 force simulation
    participant LS as localStorage
    UI->>D3: build nodes & links
    D3->>D3: tick (force layout)
    D3-->>UI: render graph
    UI->>D3: zoom / drag node
    D3-->>UI: reposition
    opt persist
        UI->>LS: save user changes
    end
```

---

</details>

## 🔐 Security

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Implemented Controls

| Control | Implementation | Effect |
|---------|---------------|--------|
| ✅ **Input validation** | Forms & search guards | Block malformed input |
| 🔒 **Client-side only** | Demo data + localStorage | No external exposure |
| 🧹 **Error boundary** | Failure isolation | Graceful fallbacks |
| 🔏 **No secrets** | Static demo data | No hardcoded credentials |

### Security Notes

> [!WARNING]
> This is a frontend-only demo application — operational data is synthetic and stored client-side; do not use it as a production control plane without a backend and real authentication.

| Limitation | Risk | Mitigation path |
|------------|------|-----------------|
| 🖥️ **No backend** | Demo data only | Add API layer if needed |
| 💾 **localStorage** | Browser-scoped, not shared | Backend persistence |
| 🔐 **No auth** | Single-user demo | Add auth if needed |

---

</details>

## 🚀 Installation & Execution

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Prerequisites

```bash
node --version   # Node 18+
npm --version
```

### Install & run dev server

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build & preview

```bash
npm run build
npm run preview
```

### Validation

```bash
npm run lint
npm run test
npm run test:e2e
npm run verify        # lint + tsc + coverage + build + e2e
```

---

</details>

## 🧪 Automated Tests

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Test Setup

Unit/component tests run with **Vitest 4** + **@testing-library/react** (config in `vitest.config.ts`, setup in `src/test/setup.ts`). End-to-end tests run with **Playwright** (`e2e/navigation.spec.ts`, `playwright.config.ts`).

| Suite | Runner | Covers |
|-------|--------|--------|
| Unit / component | Vitest | React components & logic |
| End-to-end | Playwright | `navigation.spec.ts` |
| Coverage | `@vitest/coverage-v8` | Report to `coverage/` |

```bash
npm run test            # vitest run
npm run test:coverage   # vitest coverage
npm run test:e2e        # playwright test
```

---

</details>

## 📊 Metrics & Monitoring

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| Metric | Value |
|--------|-------|
| Pages | 16 |
| Components | 28 |
| Contexts | 13 |
| Hooks | 8 |
| TS/TSX files (src) | 127 |
| Data modules | 29 |
| UI lib | React 18.3 |
| Charts | D3.js 7.9 |
| E2E | Playwright |

### Tooling

```bash
npm run lint
npm audit --omit=dev --audit-level=high
```

---

</details>

## ⚠️ Known Limitations

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!IMPORTANT]
> A frontend-only demo operations center — data is synthetic and client-local.

| Category | Issue | Status |
|----------|-------|--------|
| 🖥️ **No backend** | Operational data is demo/synthetic | ⚠️ Open — API layer |
| 💾 **localStorage** | Not shared across users/devices | ⚠️ Open — server persistence |
| 🔐 **No authentication** | Single-user client | ⚠️ Open — add auth |
| 🧪 **Test depth** | Unit suite + 1 e2e spec | ⚠️ Open — expand coverage |

</details>

---

<div align="center">

---

### Opsphere · SwissKnifeTS

*Unified engineering operations center — 16 pages, one SPA.*

[![React](https://img.shields.io/badge/Built%20with-React%2018-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/Typed-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Powered%20by-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Graphs-D3.js-F9A03C?style=flat-square&logo=d3&logoColor=white)](https://d3js.org/)

<br/>

```
"Executive view to the terminal — infrastructure, delivery, observability and governance in one place."
```

</div>
