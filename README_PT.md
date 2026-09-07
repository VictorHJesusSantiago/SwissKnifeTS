<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-Atual-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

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
   TS — Centro unificado de operações de engenharia (React / TypeScript / Vite / D3)
```

---

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Gráficos-D3.js-F9A03C?style=for-the-badge&logo=d3&logoColor=white)](https://d3js.org/)
[![Vitest](https://img.shields.io/badge/Testes-Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Status](https://img.shields.io/badge/Status-Produção--Ready-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)]()

<br/>

> **Um centro unificado de operações de engenharia construído com React, TypeScript, Vite e D3.js** —
> visão executiva, CI/CD, logs, tickets, grafos de rede & microsserviços, Kubernetes, runbooks.

<br/>

![Páginas](https://img.shields.io/badge/Páginas-16-646CFF?style=flat-square)
![Componentes](https://img.shields.io/badge/Componentes-28-61DAFB?style=flat-square)
![Arquivos TS](https://img.shields.io/badge/Arquivos%20TS-127-3178C6?style=flat-square)
![Persistência](https://img.shields.io/badge/Armazenamento-localStorage-10B981?style=flat-square)

</div>

---

## 📑 Índice

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Visão Geral](#-visão-geral)
- [Arquitetura do Sistema](#️-arquitetura-do-sistema)
- [Stack Tecnológica](#️-stack-tecnológica)
- [Padrões de Projeto](#-padrões-de-projeto-aplicados)
- [Estrutura do Projeto](#-estrutura-do-projeto)

**📦 Módulos**
- [Infraestrutura & Cloud](#-infraestrutura--cloud)
- [CI/CD & Entrega](#-cicd--entrega)
- [Observabilidade & Tickets](#-observabilidade--tickets)
- [Governança & Produtividade](#-governança--produtividade)

</td>
<td valign="top" width="50%">

**💼 Negócio**
- [Regras de Negócio](#-regras-de-negócio)
- [Requisitos Funcionais](#-requisitos-funcionais)
- [Requisitos Não Funcionais](#-requisitos-não-funcionais)

**📐 Design**
- [Modelo de Dados](#️-modelo-de-dados)
- [Fluxos do Sistema](#-fluxos-do-sistema)

**🔐 Segurança & Operação**
- [Segurança](#-segurança)
- [Instalação & Execução](#-instalação--execução)
- [Testes Automatizados](#-testes-automatizados)
- [Métricas & Monitoramento](#-métricas--monitoramento)
- [Limitações Conhecidas](#️-limitações-conhecidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visão Geral

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

**Opsphere** (pacote `opsphere`) é um **centro unificado de operações de engenharia** construído com React, TypeScript, Vite e D3.js. Ele consolida **16 páginas de produto** cobrindo infraestrutura, entrega, observabilidade e governança em uma única **single-page application**.

> 🧰 **Princípio central:** dados operacionais de demonstração em `src/data`, design system compartilhado em `src/components`, páginas com carregamento sob demanda e **persistência em `localStorage`** para ações do usuário (tickets, ativos, namespaces, runbooks). Os grafos de rede e microsserviços usam simulação de forças do D3.js com zoom e nós arrastáveis.

### 🎯 Objetivos do Sistema

| Objetivo | Descrição |
|----------|-----------|
| 🧭 **Visão executiva** | Panorama da plataforma de uma olhada |
| 🔄 **CI/CD** | Métricas & execução de pipelines |
| 📜 **Logs** | Explorador de logs com busca, filtros e exportação |
| 🎫 **Tickets** | Quadro de tickets com persistência local |
| 🌐 **Rede** | Topologia de rede interativa |
| ☸️ **Kubernetes** | Saúde de clusters & namespaces self-service |
| 🗺️ **Dependências** | Mapa de dependências entre microsserviços |
| 📋 **Runbooks** | Checklists interativos com histórico |

---

</details>

## 🏗️ Arquitetura do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Arquitetura Frontend

```mermaid
flowchart TB
    subgraph APP["⚛️  React SPA (Vite)"]
        SHELL[AppShell / layout]
        PAGES["16 Páginas (lazy)"]
        COMPONENTS["28 componentes compartilhados"]
        CTX["13 Contextos"]
        HOOKS["8 Hooks"]
        DATA["29 módulos de dados"]
    end
    APP --> D3["Simulações de força D3.js"]
    APP --> LS["Persistência localStorage"]
    SHELL --> PAGES
    PAGES --> COMPONENTS
    COMPONENTS --> CTX
    CTX --> HOOKS
    HOOKS --> DATA
    style APP fill:#1e3a5f,color:#fff
    style D3 fill:#F9A03C,color:#000
    style LS fill:#10B981,color:#fff
```

### Organização dos Módulos

```mermaid
flowchart LR
    subgraph PAGES["Páginas (16)"]
        P1[Overview] P2[Capacity] P3[Comparator] P4[Help]
    end
    subgraph PAGES2["Páginas (16)"]
        P5[Kubernetes] P6[Logs] P7[Namespaces] P8[Network]
    end
    subgraph PAGES3["Páginas (16)"]
        P9[Pipelines] P10[Runbooks] P11[Services] P12[Settings]
    end
    subgraph PAGES4["Páginas (16)"]
        P13[Terraform] P14[Tickets] P15[Assets] P16[Vulnerabilities]
    end
```

---

</details>

## 🛠️ Stack Tecnológica

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| Camada | Tecnologia | Versão | Finalidade |
|--------|-----------|--------|------------|
| **🧠 UI** | React | 18.3 | UI por componentes |
| **🧠 Linguagem** | TypeScript | 5.7 | Frontend tipado |
| **⚙️ Build** | Vite | 6 | Dev server + build |
| **📊 Gráficos** | D3.js | 7.9 | Grafos de força & charts |
| **🧩 Ícones** | lucide-react | 0.468 | Conjunto de ícones |
| **🧪 Testes unitários** | Vitest 4 + Testing Library | — | Testes de componentes |
| **🧪 E2E** | Playwright | 1.61 | Testes ponta a ponta |
| **🗄️ Persistência** | localStorage | — | Ações do usuário |
| **📐 Lint/Tipos** | ESLint 9 + tsc | — | Qualidade de código |

---

</details>

## 🎨 Padrões de Projeto Aplicados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| Padrão | Onde | Justificativa |
|--------|------|----------------|
| 🧩 **Componentização** | `src/components` | Design system reutilizável |
| ⚡ **Lazy loading** | Páginas sob demanda | Carregamento inicial mais rápido |
| 🧠 **Context + hooks** | `src/context`, `src/hooks` | Gestão de estado compartilhado |
| 🛡️ **Error boundary** | `ErrorBoundary.tsx` | Isolamento de falhas |
| 💾 **Adapter localStorage** | Tickets/ativos/namespaces | Persistência no cliente |
| 📊 **Layout de força D3** | Rede & serviços | Topologia interativa |

---

</details>

## 📁 Estrutura do Projeto

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

```
SwissKnifeTS/  (pacote "opsphere")
│
├── 📄 package.json / vite.config.ts / vitest.config.ts / playwright.config.ts
├── 📄 tsconfig*.json / eslint.config.js / index.html
├── 📂 src/
│   ├── 📂 pages/          # 16 páginas de produto (Overview, Pipelines, Logs, Tickets…)
│   ├── 📂 components/     # 28 componentes (charts, graph, layout, kubernetes, ui…)
│   ├── 📂 context/        # 13 contextos de estado
│   ├── 📂 hooks/          # 8 hooks customizados
│   ├── 📂 data/           # 29 módulos de dados operacionais de demonstração
│   ├── 📂 utils/          # 25 módulos utilitários
│   ├── 📂 config/ / types/ / i18n/ / styles/ / test/
│   └── 📂 …/
├── 📂 e2e/                # Specs Playwright (navigation.spec.ts)
├── 📂 docs/ / public/ / coverage/ / dist/
│
├── 📄 README.md           # 🇺🇸 Inglês (principal)
├── 📄 README_PT.md        # 🇧🇷 Português
└── 📄 README_ES.md        # 🇪🇸 Espanhol
```

---

</details>

## 📦 Módulos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### 🏗️ Infraestrutura & Cloud

`KubernetesPage` (saúde de clusters), `NamespacesPage` (portal self-service), `TerraformPage` (explorador de Terraform State), `CapacityPage` (capacidade & alocação de equipes), `AssetsPage` (gestão de ativos de TI).

### 🔄 CI/CD & Entrega

`PipelinesPage` (métricas & execução de pipelines), `ServicesPage` (mapa de dependências entre microsserviços), `ComparatorPage` (comparação de serviços).

### 📜 Observabilidade & Tickets

`LogsPage` (explorador de logs com busca/filtros/exportação), `TicketsPage` (quadro de tickets com persistência local), `NetworkPage` (topologia de rede interativa).

### 🛡️ Governança & Produtividade

`VulnerabilitiesPage` (gestão & remediação), `RunbooksPage` (checklists interativos com histórico), `OverviewPage` (visão executiva), `SettingsPage`, `HelpPage`.

---

</details>

## 💼 Regras de Negócio

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| # | Regra | Aplicação |
|---|-------|-----------|
| RN-01 | Ações do usuário persistem localmente | Adapter `localStorage` |
| RN-02 | Páginas carregam sob demanda | Roteamento com lazy-loading |
| RN-03 | Rede & serviços renderizam via D3 | Simulação de forças |
| RN-04 | Dados operacionais são dados demo realistas | Módulos `src/data` |
| RN-05 | Falhas de UI são isoladas | Error boundary |
| RN-06 | Design consistente via componentes compartilhados | Design system |

---

</details>

## ✅ Requisitos Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Requisito | Prioridade | Status |
|----|-----------|------------|--------|
| **RF-01** | Visão executiva da plataforma | 🔴 Alta | ✅ Implementado |
| **RF-02** | Métricas & execução de pipelines | 🔴 Alta | ✅ Implementado |
| **RF-03** | Explorador de logs (busca/filtro/exportação) | 🔴 Alta | ✅ Implementado |
| **RF-04** | Quadro de tickets com persistência | 🔴 Alta | ✅ Implementado |
| **RF-05** | Grafo de topologia de rede (D3) | 🟡 Média | ✅ Implementado |
| **RF-06** | Saúde Kubernetes & namespaces | 🟡 Média | ✅ Implementado |
| **RF-07** | Explorador de Terraform State | 🟡 Média | ✅ Implementado |
| **RF-08** | Gestão de vulnerabilidades & runbooks | 🟢 Baixa | ✅ Implementado |

---

</details>

## ⚡ Requisitos Não Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Categoria | Requisito | Meta |
|----|-----------|-----------|------|
| **RNF-01** | ⚡ Performance | Páginas com lazy load | Carregamento inicial rápido |
| **RNF-02** | ✅ Correção | Cobertura unitária + e2e | Vitest + Playwright |
| **RNF-03** | 🧩 Manutenibilidade | Design system por componentes | 28 componentes compartilhados |
| **RNF-04** | 🔒 Robustez | Isolamento por error boundary | Falhas graciosas |
| **RNF-05** | 🔧 Tooling | Lint + typecheck + build limpos | ESLint + `tsc -b` |

---

</details>

## 🗄️ Modelo de Dados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!NOTE]
> Os dados operacionais de demonstração vivem em `src/data`; as ações do usuário persistem em `localStorage`. Nenhum backend/banco é exigido.

| Entidade | Atributos | Fonte |
|----------|-----------|-------|
| 🎫 Ticket | id, título, status, responsável, prioridade | localStorage |
| 📦 Asset | id, nome, tipo, dono, estado | localStorage |
| ☸️ Namespace | nome, time, quota, status | localStorage |
| 📋 Runbook | id, passos, checklist, histórico | localStorage |
| 📡 Pipeline | nome, status, duração, taxa de sucesso | dados demo |
| 📜 Log | nível, mensagem, timestamp, fonte | dados demo |
| 🌐 Nó do grafo | id, rótulo, grupo, links | dados demo (D3) |

---

</details>

## 🔄 Fluxos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Fluxo de Carregamento de Página (Lazy)

```mermaid
flowchart LR
    A([Rota]) --> B[Import lazy da página]
    B --> C{Suspense}
    C -- Carregando --> D[Fallback]
    C -- Pronto --> E[Renderizar página]
    E --> F[Componentes compartilhados + contexto]
    style C fill:#1565C0,color:#fff
```

### Fluxo de Interação do Grafo D3

```mermaid
sequenceDiagram
    autonumber
    participant UI as Página Rede/Serviços
    participant D3 as Simulação de força D3
    participant LS as localStorage
    UI->>D3: construir nós & links
    D3->>D3: tick (layout de forças)
    D3-->>UI: renderizar grafo
    UI->>D3: zoom / arrastar nó
    D3-->>UI: reposicionar
    opt persistir
        UI->>LS: salvar mudanças do usuário
    end
```

---

</details>

## 🔐 Segurança

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Controles Implementados

| Controle | Implementação | Efeito |
|----------|---------------|--------|
| ✅ **Validação de entrada** | Guards de formulários & busca | Bloquear entrada inválida |
| 🔒 **Somente cliente** | Dados demo + localStorage | Sem exposição externa |
| 🧹 **Error boundary** | Isolamento de falhas | Fallbacks graciosos |
| 🔏 **Sem segredos** | Dados demo estáticos | Sem credenciais hardcoded |

### Notas de Segurança

> [!WARNING]
> Esta é uma aplicação demo apenas frontend — os dados operacionais são sintéticos e armazenados no cliente; não a use como plano de controle de produção sem um backend e autenticação real.

| Limitação | Risco | Caminho de mitigação |
|-----------|-------|----------------------|
| 🖥️ **Sem backend** | Dados demo apenas | Adicionar camada de API se necessário |
| 💾 **localStorage** | Escopo do navegador, não compartilhado | Persistência em backend |
| 🔐 **Sem auth** | Demo de usuário único | Adicionar auth se necessário |

---

</details>

## 🚀 Instalação & Execução

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Pré-requisitos

```bash
node --version   # Node 18+
npm --version
```

### Instalar & rodar dev server

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

### Build & preview

```bash
npm run build
npm run preview
```

### Validação

```bash
npm run lint
npm run test
npm run test:e2e
npm run verify        # lint + tsc + coverage + build + e2e
```

---

</details>

## 🧪 Testes Automatizados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Configuração de Testes

Testes unitários/de componentes rodam com **Vitest 4** + **@testing-library/react** (config em `vitest.config.ts`, setup em `src/test/setup.ts`). Testes ponta a ponta rodam com **Playwright** (`e2e/navigation.spec.ts`, `playwright.config.ts`).

| Suíte | Runner | Cobre |
|-------|--------|-------|
| Unitário / componente | Vitest | Componentes React & lógica |
| Ponta a ponta | Playwright | `navigation.spec.ts` |
| Cobertura | `@vitest/coverage-v8` | Relatório em `coverage/` |

```bash
npm run test            # vitest run
npm run test:coverage   # vitest coverage
npm run test:e2e        # playwright test
```

---

</details>

## 📊 Métricas & Monitoramento

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| Métrica | Valor |
|---------|-------|
| Páginas | 16 |
| Componentes | 28 |
| Contextos | 13 |
| Hooks | 8 |
| Arquivos TS/TSX (src) | 127 |
| Módulos de dados | 29 |
| Lib de UI | React 18.3 |
| Gráficos | D3.js 7.9 |
| E2E | Playwright |

### Tooling

```bash
npm run lint
npm audit --omit=dev --audit-level=high
```

---

</details>

## ⚠️ Limitações Conhecidas

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!IMPORTANT]
> Um centro de operações demo apenas frontend — os dados são sintéticos e locais ao cliente.

| Categoria | Problema | Status |
|-----------|----------|--------|
| 🖥️ **Sem backend** | Dados operacionais são demo/sintéticos | ⚠️ Aberto — camada de API |
| 💾 **localStorage** | Não compartilhado entre usuários/dispositivos | ⚠️ Aberto — persistência em servidor |
| 🔐 **Sem autenticação** | Cliente de usuário único | ⚠️ Aberto — adicionar auth |
| 🧪 **Profundidade de teste** | Suíte unitária + 1 spec e2e | ⚠️ Aberto — expandir cobertura |

</details>

---

<div align="center">

---

### Opsphere · SwissKnifeTS

*Centro unificado de operações de engenharia — 16 páginas, uma SPA.*

[![React](https://img.shields.io/badge/Construído%20com-React%2018-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/Tipado-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Powered%20by-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Grafos-D3.js-F9A03C?style=flat-square&logo=d3&logoColor=white)](https://d3js.org/)

<br/>

```
"Da visão executiva ao terminal — infraestrutura, entrega, observabilidade e governança em um só lugar."
```

</div>
