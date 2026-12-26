<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-Actual-C60B1E?style=for-the-badge)](README_ES.md)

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
   TS — Centro unificado de operaciones de ingeniería (React / TypeScript / Vite / D3)
```

---

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Gráficos-D3.js-F9A03C?style=for-the-badge&logo=d3&logoColor=white)](https://d3js.org/)
[![Vitest](https://img.shields.io/badge/Pruebas-Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Estado](https://img.shields.io/badge/Estado-Producción--Ready-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)]()

<br/>

> **Un centro unificado de operaciones de ingeniería construido con React, TypeScript, Vite y D3.js** —
> visión ejecutiva, CI/CD, logs, tickets, grafos de red & microservicios, Kubernetes, runbooks.

<br/>

![Páginas](https://img.shields.io/badge/Páginas-16-646CFF?style=flat-square)
![Componentes](https://img.shields.io/badge/Componentes-28-61DAFB?style=flat-square)
![Archivos TS](https://img.shields.io/badge/Archivos%20TS-127-3178C6?style=flat-square)
![Persistencia](https://img.shields.io/badge/Almacenamiento-localStorage-10B981?style=flat-square)

</div>

---

## 📑 Tabla de Contenidos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Resumen](#-resumen)
- [Arquitectura del Sistema](#️-arquitectura-del-sistema)
- [Stack Tecnológico](#️-stack-tecnológico)
- [Patrones de Diseño](#-patrones-de-diseño-aplicados)
- [Estructura del Proyecto](#-estructura-del-proyecto)

**📦 Módulos**
- [Infraestructura & Cloud](#-infraestructura--cloud)
- [CI/CD & Entrega](#-cicd--entrega)
- [Observabilidad & Tickets](#-observabilidad--tickets)
- [Gobernanza & Productividad](#-gobernanza--productividad)

</td>
<td valign="top" width="50%">

**💼 Negocio**
- [Reglas de Negocio](#-reglas-de-negocio)
- [Requisitos Funcionales](#-requisitos-funcionales)
- [Requisitos No Funcionales](#-requisitos-no-funcionales)

**📐 Diseño**
- [Modelo de Datos](#️-modelo-de-datos)
- [Flujos del Sistema](#-flujos-del-sistema)

**🔐 Seguridad & Operación**
- [Seguridad](#-seguridad)
- [Instalación & Ejecución](#-instalación--ejecución)
- [Pruebas Automatizadas](#-pruebas-automatizadas)
- [Métricas & Monitoreo](#-métricas--monitoreo)
- [Limitaciones Conocidas](#️-limitaciones-conocidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visión General

<details>
<summary>Haga clic para expandir o contraer esta sección</summary>

Esta sección resume el propósito y los flujos del proyecto. Consulte también las descripciones de módulos existentes en este README.

</details>


---

<div align="center">

---

### Opsphere · SwissKnifeTS

*Centro unificado de operaciones de ingeniería — 16 páginas, una SPA.*

[![React](https://img.shields.io/badge/Construido%20con-React%2018-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/Tipado-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Powered%20by-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![D3](https://img.shields.io/badge/Grafos-D3.js-F9A03C?style=flat-square&logo=d3&logoColor=white)](https://d3js.org/)

<br/>

```
"De la visión ejecutiva al terminal — infraestructura, entrega, observabilidad y gobernanza en un solo lugar."
```

</div>
## 🏗️ Arquitectura del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Arquitectura Frontend

```mermaid
flowchart TB
    subgraph APP["⚛️  React SPA (Vite)"]
        SHELL[AppShell / layout]
        PAGES["16 Páginas (lazy)"]
        COMPONENTS["28 componentes compartidos"]
        CTX["13 Contextos"]
        HOOKS["8 Hooks"]
        DATA["29 módulos de datos"]
    end
    APP --> D3["Simulaciones de fuerza D3.js"]
    APP --> LS["Persistencia localStorage"]
    SHELL --> PAGES
    PAGES --> COMPONENTS
    COMPONENTS --> CTX
    CTX --> HOOKS
    HOOKS --> DATA
    style APP fill:#1e3a5f,color:#fff
    style D3 fill:#F9A03C,color:#000
    style LS fill:#10B981,color:#fff
```

### Organización de los Módulos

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

## 🛠️ Stack Tecnológico

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| Capa | Tecnología | Versión | Propósito |
|------|-----------|---------|-----------|
| **🧠 UI** | React | 18.3 | UI por componentes |
| **🧠 Lenguaje** | TypeScript | 5.7 | Frontend tipado |
| **⚙️ Build** | Vite | 6 | Dev server + build |
| **📊 Gráficos** | D3.js | 7.9 | Grafos de fuerza & charts |
| **🧩 Iconos** | lucide-react | 0.468 | Conjunto de iconos |
| **🧪 Pruebas unitarias** | Vitest 4 + Testing Library | — | Pruebas de componentes |
| **🧪 E2E** | Playwright | 1.61 | Pruebas de extremo a extremo |
| **🗄️ Persistencia** | localStorage | — | Acciones del usuario |
| **📐 Lint/Tipos** | ESLint 9 + tsc | — | Calidad de código |

---

</details>

## 🎨 Patrones de Diseño Aplicados

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| Patrón | Dónde | Justificación |
|--------|-------|---------------|
| 🧩 **Componentización** | `src/components` | Design system reutilizable |
| ⚡ **Lazy loading** | Páginas bajo demanda | Carga inicial más rápida |
| 🧠 **Context + hooks** | `src/context`, `src/hooks` | Gestión de estado compartido |
| 🛡️ **Error boundary** | `ErrorBoundary.tsx` | Aislamiento de fallos |
| 💾 **Adapter localStorage** | Tickets/activos/namespaces | Persistencia en el cliente |
| 📊 **Layout de fuerza D3** | Red & servicios | Topología interactiva |

---

</details>

## 📁 Estructura del Proyecto

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

```
SwissKnifeTS/  (paquete "opsphere")
│
├── 📄 package.json / vite.config.ts / vitest.config.ts / playwright.config.ts
├── 📄 tsconfig*.json / eslint.config.js / index.html
├── 📂 src/
│   ├── 📂 pages/          # 16 páginas de producto (Overview, Pipelines, Logs, Tickets…)
│   ├── 📂 components/     # 28 componentes (charts, graph, layout, kubernetes, ui…)
│   ├── 📂 context/        # 13 contextos de estado
│   ├── 📂 hooks/          # 8 hooks personalizados
│   ├── 📂 data/           # 29 módulos de datos operativos de demostración
│   ├── 📂 utils/          # 25 módulos de utilidades
│   ├── 📂 config/ / types/ / i18n/ / styles/ / test/
│   └── 📂 …/
├── 📂 e2e/                # Specs Playwright (navigation.spec.ts)
├── 📂 docs/ / public/ / coverage/ / dist/
│
├── 📄 README.md           # 🇺🇸 Inglés (principal)
├── 📄 README_PT.md        # 🇧🇷 Portugués
└── 📄 README_ES.md        # 🇪🇸 Español
```

---

</details>

## 📦 Módulos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### 🏗️ Infraestructura & Cloud

`KubernetesPage` (salud de clústeres), `NamespacesPage` (portal self-service), `TerraformPage` (explorador de Terraform State), `CapacityPage` (capacidad & asignación de equipos), `AssetsPage` (gestión de activos de TI).

### 🔄 CI/CD & Entrega

`PipelinesPage` (métricas & ejecución de pipelines), `ServicesPage` (mapa de dependencias entre microservicios), `ComparatorPage` (comparación de servicios).

### 📜 Observabilidad & Tickets

`LogsPage` (explorador de logs con búsqueda/filtros/exportación), `TicketsPage` (tablero de tickets con persistencia local), `NetworkPage` (topología de red interactiva).

### 🛡️ Gobernanza & Productividad

`VulnerabilitiesPage` (gestión & remediación), `RunbooksPage` (checklists interactivos con historial), `OverviewPage` (visión ejecutiva), `SettingsPage`, `HelpPage`.

---

</details>

## 💼 Reglas de Negocio

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| # | Regla | Aplicación |
|---|-------|------------|
| RN-01 | Las acciones del usuario persisten localmente | Adapter `localStorage` |
| RN-02 | Las páginas cargan bajo demanda | Enrutamiento con lazy-loading |
| RN-03 | Red & servicios se renderizan vía D3 | Simulación de fuerzas |
| RN-04 | Los datos operativos son datos demo realistas | Módulos `src/data` |
| RN-05 | Los fallos de UI están aislados | Error boundary |
| RN-06 | Diseño consistente vía componentes compartidos | Design system |

---

</details>

## ✅ Requisitos Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Requisito | Prioridad | Estado |
|----|-----------|-----------|--------|
| **RF-01** | Visión ejecutiva de la plataforma | 🔴 Alta | ✅ Implementado |
| **RF-02** | Métricas & ejecución de pipelines | 🔴 Alta | ✅ Implementado |
| **RF-03** | Explorador de logs (búsqueda/filtro/exportación) | 🔴 Alta | ✅ Implementado |
| **RF-04** | Tablero de tickets con persistencia | 🔴 Alta | ✅ Implementado |
| **RF-05** | Grafo de topología de red (D3) | 🟡 Media | ✅ Implementado |
| **RF-06** | Salud Kubernetes & namespaces | 🟡 Media | ✅ Implementado |
| **RF-07** | Explorador de Terraform State | 🟡 Media | ✅ Implementado |
| **RF-08** | Gestión de vulnerabilidades & runbooks | 🟢 Baja | ✅ Implementado |

---

</details>

## ⚡ Requisitos No Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Categoría | Requisito | Meta |
|----|-----------|-----------|------|
| **RNF-01** | ⚡ Rendimiento | Páginas con lazy load | Carga inicial rápida |
| **RNF-02** | ✅ Corrección | Cobertura unitaria + e2e | Vitest + Playwright |
| **RNF-03** | 🧩 Mantenibilidad | Design system por componentes | 28 componentes compartidos |
| **RNF-04** | 🔒 Robustez | Aislamiento por error boundary | Fallos ordenados |
| **RNF-05** | 🔧 Tooling | Lint + typecheck + build limpios | ESLint + `tsc -b` |

---

</details>

## 🗄️ Modelo de Datos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!NOTE]
> Los datos operativos de demostración viven en `src/data`; las acciones del usuario persisten en `localStorage`. No se requiere ningún backend/base de datos.

| Entidad | Atributos | Fuente |
|---------|-----------|--------|
| 🎫 Ticket | id, título, estado, responsable, prioridad | localStorage |
| 📦 Asset | id, nombre, tipo, dueño, estado | localStorage |
| ☸️ Namespace | nombre, equipo, quota, estado | localStorage |
| 📋 Runbook | id, pasos, checklist, historial | localStorage |
| 📡 Pipeline | nombre, estado, duración, tasa de éxito | datos demo |
| 📜 Log | nivel, mensaje, timestamp, fuente | datos demo |
| 🌐 Nodo del grafo | id, etiqueta, grupo, links | datos demo (D3) |

---

</details>

## 🔄 Flujos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Flujo de Carga de Página (Lazy)

```mermaid
flowchart LR
    A([Ruta]) --> B[Import lazy de la página]
    B --> C{Suspense}
    C -- Cargando --> D[Fallback]
    C -- Listo --> E[Renderizar página]
    E --> F[Componentes compartidos + contexto]
    style C fill:#1565C0,color:#fff
```

### Flujo de Interacción del Grafo D3

```mermaid
sequenceDiagram
    autonumber
    participant UI as Página Red/Servicios
    participant D3 as Simulación de fuerza D3
    participant LS as localStorage
    UI->>D3: construir nodos & links
    D3->>D3: tick (layout de fuerzas)
    D3-->>UI: renderizar grafo
    UI->>D3: zoom / arrastrar nodo
    D3-->>UI: reposicionar
    opt persistir
        UI->>LS: guardar cambios del usuario
    end
```

---

</details>

## 🔐 Seguridad

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Controles Implementados

| Control | Implementación | Efecto |
|---------|---------------|--------|
| ✅ **Validación de entrada** | Guards de formularios & búsqueda | Bloquear entrada inválida |
| 🔒 **Solo cliente** | Datos demo + localStorage | Sin exposición externa |
| 🧹 **Error boundary** | Aislamiento de fallos | Fallbacks ordenados |
| 🔏 **Sin secretos** | Datos demo estáticos | Sin credenciales hardcoded |

### Notas de Seguridad

> [!WARNING]
> Esta es una aplicación demo solo frontend — los datos operativos son sintéticos y se almacenan en el cliente; no la use como plano de control de producción sin un backend y autenticación real.

| Limitación | Riesgo | Camino de mitigación |
|------------|--------|----------------------|
| 🖥️ **Sin backend** | Datos demo solamente | Añadir capa de API si es necesario |
| 💾 **localStorage** | Ámbito del navegador, no compartido | Persistencia en backend |
| 🔐 **Sin auth** | Demo de usuario único | Añadir auth si es necesario |

---

</details>

## 🚀 Instalación & Ejecución

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Prerrequisitos

```bash
node --version   # Node 18+
npm --version
```

### Instalar & ejecutar dev server

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Build & preview

```bash
npm run build
npm run preview
```

### Validación

```bash
npm run lint
npm run test
npm run test:e2e
npm run verify        # lint + tsc + coverage + build + e2e
```

---

</details>

## 🧪 Pruebas Automatizadas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Configuración de Pruebas

Las pruebas unitarias/de componentes corren con **Vitest 4** + **@testing-library/react** (config en `vitest.config.ts`, setup en `src/test/setup.ts`). Las pruebas de extremo a extremo corren con **Playwright** (`e2e/navigation.spec.ts`, `playwright.config.ts`).

| Suite | Runner | Cubre |
|-------|--------|-------|
| Unitaria / componente | Vitest | Componentes React & lógica |
| Extremo a extremo | Playwright | `navigation.spec.ts` |
| Cobertura | `@vitest/coverage-v8` | Informe en `coverage/` |

```bash
npm run test            # vitest run
npm run test:coverage   # vitest coverage
npm run test:e2e        # playwright test
```

---

</details>

## 📊 Métricas & Monitorización

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| Métrica | Valor |
|---------|-------|
| Páginas | 16 |
| Componentes | 28 |
| Contextos | 13 |
| Hooks | 8 |
| Archivos TS/TSX (src) | 127 |
| Módulos de datos | 29 |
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

## ⚠️ Limitaciones Conocidas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!IMPORTANT]
> Un centro de operaciones demo solo frontend — los datos son sintéticos y locales al cliente.

| Categoría | Problema | Estado |
|-----------|----------|--------|
| 🖥️ **Sin backend** | Los datos operativos son demo/sintéticos | ⚠️ Abierto — capa de API |
| 💾 **localStorage** | No compartido entre usuarios/dispositivos | ⚠️ Abierto — persistencia en servidor |
| 🔐 **Sin autenticación** | Cliente de usuario único | ⚠️ Abierto — añadir auth |
| 🧪 **Profundidad de prueba** | Suite unitaria + 1 spec e2e | ⚠️ Abierto — ampliar cobertura |

</details>

### 🌟 Resumen

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

**Opsphere** (paquete `opsphere`) es un **centro unificado de operaciones de ingeniería** construido con React, TypeScript, Vite y D3.js. Consolida **16 páginas de producto** que cubren infraestructura, entrega, observabilidad y gobernanza en una sola **single-page application**.

> 🧰 **Principio central:** datos operativos de demostración en `src/data`, design system compartido en `src/components`, páginas con carga bajo demanda y **persistencia en `localStorage`** para las acciones del usuario (tickets, activos, namespaces, runbooks). Los grafos de red y microservicios usan simulación de fuerzas de D3.js con zoom y nodos arrastrables.

### 🎯 Objetivos del Sistema

| Objetivo | Descripción |
|----------|-------------|
| 🧭 **Visión ejecutiva** | Panorama de la plataforma de un vistazo |
| 🔄 **CI/CD** | Métricas & ejecución de pipelines |
| 📜 **Logs** | Explorador de logs con búsqueda, filtros y exportación |
| 🎫 **Tickets** | Tablero de tickets con persistencia local |
| 🌐 **Red** | Topología de red interactiva |
| ☸️ **Kubernetes** | Salud de clústeres & namespaces self-service |
| 🗺️ **Dependencias** | Mapa de dependencias entre microservicios |
| 📋 **Runbooks** | Checklists interactivos con historial |

---

</details>
