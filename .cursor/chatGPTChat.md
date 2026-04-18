alright—this version is tighter, aligned with your **current decisions (Pi + Effect, OSS, no mastra)** and actually buildable.

---

# 📄 Product Requirements Document (PRD)

## 🧠 Product Name

**Socrates**

---

## 🎯 Vision

Socrates is an **open-source developer learning agent** embedded in VS Code that helps users **build deep understanding while coding**, instead of passively consuming answers.

It behaves like a **teacher inside your editor**, not a code generator.

---

## ❗ Problem Statement

Developers today learn through:

* fragmented docs
* generic AI responses
* trial-and-error without guidance

This leads to:

* shallow understanding
* poor mental models
* constant context switching

Even AI tools (Copilot, ChatGPT):

* optimize for **answers**, not **learning**
* lack awareness of **user context + skill level**
* don’t guide thinking

---

## 💡 Solution

Socrates creates a **tight learning loop inside the editor**:

```text
code → contextual understanding → guided interaction → mental model update
```

Instead of giving answers directly, it:

* explains code in context
* asks guiding (Socratic) questions
* adapts explanations based on user behavior
* visualizes structure and flow

---

## 🧩 Core Principles

1. **Learning > Answering**
2. **Context > Generic Explanation**
3. **Active Thinking > Passive Consumption**
4. **Control > Abstraction (own the cognition loop)**
5. **Composable System > Monolithic Agent**

---

## 🏗️ System Architecture

```text
[ VS Code Extension (TypeScript) ]
    - commands
    - UI (chat, hover, panel)
    - editor context

        ↓

[ Effect Agent Core ]
    - decision engine (learning loop)
    - orchestration (flows, retries, state)
    - dependency injection

        ↓

[ Pi Capability Layer ]
    - LLM calls
    - tool execution
    - (future) search, memory

        ↓

[ External Systems ]
    - APIs (LLMs, search)
    - (future) Rust services
```

---

## 🧠 Core System Components

### 1. Context Extraction (VS Code Layer)

Collects:

* selected code
* file content (optional)
* language
* imports / dependencies (basic v1)

---

### 2. Cognition Layer (Agent Core — Effect)

This is the **core differentiator**.

Implements:

```text
observe → decide → act
```

---

### 3. Decision Engine (Pure Logic)

Determines behavior:

```ts
type Decision =
  | { type: "EXPLAIN" }
  | { type: "ASK" }
  | { type: "SEARCH_EXPLAIN" }
  | { type: "NONE" }
```

This logic is:

* deterministic (v1)
* evolves over time

---

### 4. Execution Layer (Effect)

Handles:

* LLM calls
* tool chaining
* retries / fallbacks
* async orchestration

---

### 5. Capability Layer (Pi)

Provides:

* LLM interaction
* tool execution
* extensibility for:

  * search
  * memory
  * workflows

---

### 6. Visualization Layer (Future)

* Mermaid diagrams
* clickable → code navigation
* flow representation

---

## 🔁 Core Agent Behavior (v1)

### Flow:

1. User selects code or triggers command
2. Context is extracted
3. Agent decides:

   * explain
   * ask question
4. Executes action
5. Displays result

---

## 🚀 MVP Scope (v0)

### Included:

* VS Code command: **“Explain with Socrates”**
* Selected code → contextual explanation
* Basic decision logic:

  * explain OR ask
* LLM integration via Pi
* Effect-based orchestration

---

### Excluded:

* full project analysis
* embeddings / vector DB
* persistent memory
* diagrams
* rust backend
* complex multi-step agents

---

## 📈 Iteration Roadmap

### Phase 1 — Core Loop

* explanation pipeline
* simple decision logic

---

### Phase 2 — Context Awareness

* detect imports
* explain library usage

---

### Phase 3 — Guided Learning

* better question generation
* adaptive explanations

---

### Phase 4 — Flow Understanding

* multi-function reasoning
* execution flow mapping

---

### Phase 5 — Visualization

* mermaid diagrams
* interactive navigation

---

### Phase 6 — Intelligence Layer

* user learning model
* concept tracking
* difficulty adaptation

---

### Phase 7 — Performance Layer

* Rust services:

  * code indexing
  * dependency graphs
  * fast retrieval

---

## ⚙️ Technical Decisions

### Language

* TypeScript (VS Code + Effect)

---

### Agent Core

* **Effect**

  * orchestration
  * error handling
  * composability
  * DI

---

### Capability Layer

* **Pi**

  * tool execution
  * LLM abstraction

---

### Wrapping Strategy

All Pi APIs are wrapped as Effect services:

```text
llmEffect → Pi LLM
searchEffect → Pi search (future)
```

ensures:

* replaceability
* control
* composability

---

## 🦀 Rust (Future Role)

Used only when needed:

* codebase indexing
* dependency graph building
* high-performance analysis

Not part of MVP.

---

## ⚠️ Risks

### 1. Overengineering

→ strict MVP scope

### 2. Weak agent behavior

→ iterative loop refinement

### 3. Infra complexity (Pi)

→ minimal capabilities initially

---

## 🎯 Success Criteria (MVP)

* user can:

  * select code
  * receive meaningful explanation

* explanation:

  * reflects actual code context
  * improves understanding

* basic interactive behavior exists

---

## 🧠 North Star

```text
Socrates is not a chatbot.
It is a system that shapes how developers think while coding.
```

---

## 🔥 One-line Strategy

```text
Own the cognition → orchestrate with Effect → execute with Pi
```

---

## 🧭 Immediate Next Step

Build:

```text
VS Code command → extract selection → runAgent → display explanation
```

No extra features.

---

if you want next, we go straight into:

* **folder structure + actual starter code**
* or your **decision engine v1 (real logic, not just types)**

this PRD is solid—you’re not guessing anymore.
